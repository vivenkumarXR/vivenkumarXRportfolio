-- Let's Learn Morse Code: Blackout
-- The leaderboard, online saving, who took part, and a list of anything fishy.
--
-- HOW TO USE: in Supabase open "SQL Editor", paste this whole file, press "Run".
-- If Supabase asks you to confirm, confirm: the file replaces the empty tables of its first version.
-- You can run it again safely. It never deletes a player.
--
-- WHERE TO LOOK ("Table Editor" in the left menu; times are in UTC, India is 5:30 ahead)
--  * llmc_players   everyone who played: codename, the name and email of adults who agreed, scores, warnings.
--                   Tick "hidden" to take someone off the leaderboard, untick it to put them back.
--                   Delete a row to delete that player for good.
--  * llmc_warnings  anything fishy. A warning is a hint, not proof.
--  Names and emails are what someone typed. Nobody checks them, so they don't prove who it was.
--
-- HOW IT WORKS
--  * Every player has a secret 12-letter save code. It opens their progress on another device.
--    Only a hash of it is stored.
--  * A name or email is only stored together with the time that person agreed, and to which privacy note.
--    Both are wiped when they ask in Settings, or a year after they last played.
--  * The website can add a name and email, but it can never read them back.
--  * Codenames are generated ("Swift Falcon 42"), so no real name or rude word can get on the board.
--  * Scores are added up here from each day's best, and no day counts for more than is possible.
--  * What the course itself never sends (impossible scores, skipped days) also hides that player.
--  * A deleted player stays deleted: their other devices are told to stop saving online.
--  * The website can only call the seven functions listed at the very end. It can't touch the tables.

-- The first version of this file made different tables. Replace them, but only if nobody has played yet.
do $$
begin
  if to_regclass('public.llmc_secret') is not null then
    if exists (select 1 from public.llmc_players) then
      raise exception 'There are already players in the old tables. Nothing was changed.';
    end if;
    drop table public.llmc_devices, public.llmc_players, public.llmc_secret;
  end if;
end;
$$;
drop function if exists public.llmc_email(text, text, text, text, jsonb);
drop function if exists public.llmc_email_hash(text);
drop function if exists public.llmc_delete(text);

/* ------------------------------ rules ------------------------------- */

-- The most a perfect player can score on day 1, day 2, ... day 21.
-- If the points in the course ever change, change these too.
create or replace function public.llmc_max_points()
returns integer[]
language sql immutable
set search_path = ''
as $$
  select array[630,610,510,520,530,530,570,640,530,500,480,530,670,580,630,340,315,540,700,210,310];
$$;

-- The same words as in store.js.
create or replace function public.llmc_codename_ok(p_name text)
returns boolean
language sql immutable
set search_path = ''
as $$
  select coalesce(p_name ~ '^(Midnight|Silent|Swift|Lucky|Brave|Clever|Hidden|Electric|Shadow|Secret|Golden|Cosmic|Rapid|Mighty|Sneaky|Starry) (Owl|Comet|Falcon|Fox|Spark|Echo|Panther|Rocket|Badger|Lantern|Tiger|Otter|Raven|Gecko|Wolf|Dolphin) [0-9]{2}$', false);
$$;

/* ------------------------------ tables ------------------------------ */

create table if not exists public.llmc_players (
  codename     text not null,
  real_name    text,
  email        text,
  points       integer not null default 0,
  days         integer not null default 0,
  stars        integer not null default 0,
  warnings     integer not null default 0,
  last_warning text,
  hidden       boolean not null default false,
  joined       timestamptz not null default now(),
  last_seen    timestamptz not null default now(),
  agreed_at    timestamptz,
  agreed_to    text,
  streak       integer not null default 0,
  points_at    timestamptz not null default now(),
  burst_days   integer not null default 0,
  burst_at     timestamptz not null default now(),
  progress     jsonb not null default '{}'::jsonb,
  code_hash    text not null unique,
  id           uuid primary key default gen_random_uuid(),
  constraint llmc_codename_ok check (public.llmc_codename_ok(codename)),
  constraint llmc_real_name_ok check (length(real_name) between 1 and 60),
  constraint llmc_email_ok check (length(email) between 6 and 254),
  -- no name or email without a record of when that person agreed, and to which privacy note
  constraint llmc_agreed check ((real_name is null and email is null) or (agreed_at is not null and agreed_to is not null))
);

create table if not exists public.llmc_warnings (
  at        timestamptz not null default now(),
  codename  text,
  what      text not null,
  detail    text,
  player_id uuid references public.llmc_players (id) on delete set null,
  id        bigint generated always as identity primary key
);

-- Save codes of deleted players, so another device doesn't bring them back.
create table if not exists public.llmc_deleted (
  code_hash text primary key,
  at        timestamptz not null default now()
);

comment on table public.llmc_players is 'Everyone who played the Morse course. Tick hidden to take someone off the leaderboard.';
comment on column public.llmc_players.real_name is 'Only from adults who agreed. Typed by the player, not checked.';
comment on column public.llmc_players.email is 'Only from adults who agreed. Typed by the player, not checked. Use it only to know who took part and to sort out cheating.';
comment on column public.llmc_players.agreed_to is 'Date of the privacy note this person agreed to.';
comment on table public.llmc_warnings is 'Anything fishy. A warning is a hint, not proof. Without a codename, someone called the database directly.';

create index if not exists llmc_players_board_idx on public.llmc_players (points desc, points_at) where days > 0 and not hidden;
create index if not exists llmc_players_joined_idx on public.llmc_players (joined);
create index if not exists llmc_players_agreed_idx on public.llmc_players (last_seen) where agreed_at is not null;
create index if not exists llmc_warnings_player_idx on public.llmc_warnings (player_id, at);
create index if not exists llmc_warnings_at_idx on public.llmc_warnings (at);

alter table public.llmc_players enable row level security;
alter table public.llmc_warnings enable row level security;
alter table public.llmc_deleted enable row level security;
revoke all on table public.llmc_players, public.llmc_warnings, public.llmc_deleted from public, anon, authenticated;

create or replace function public.llmc_remember_delete()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  insert into public.llmc_deleted (code_hash) values (old.code_hash) on conflict (code_hash) do update set at = now();
  return old;
end;
$$;
drop trigger if exists llmc_players_deleted on public.llmc_players;
create trigger llmc_players_deleted after delete on public.llmc_players
  for each row execute function public.llmc_remember_delete();

/* ------------------------- inside helpers --------------------------- */

-- Nothing comes back for something that isn't a save code.
create or replace function public.llmc_code_hash(p_code text)
returns text
language sql immutable
set search_path = ''
as $$
  select case when upper(p_code) ~ '^[A-Z2-9]{12}$'
              then encode(sha256(convert_to(upper(p_code), 'UTF8')), 'hex') end;
$$;

-- A whole number from a piece of progress. Anything odd counts as 0.
create or replace function public.llmc_num(p_from jsonb, p_key text)
returns integer
language sql immutable
set search_path = ''
as $$
  select case when jsonb_typeof(p_from -> p_key) = 'number'
              then least(greatest((p_from ->> p_key)::numeric, 0), 1000000)::integer
              else 0 end;
$$;

-- A date like 2026-12-25, or nothing.
create or replace function public.llmc_date(p_from jsonb)
returns text
language sql immutable
set search_path = ''
as $$
  select case when p_from ->> 'last' ~ '^20[0-9]{2}-[0-9]{2}-[0-9]{2}$' then p_from ->> 'last' end;
$$;

-- Two copies of the same player's progress become one: the best of each day.
-- Days open one after another, so counting stops at the first day that isn't done.
create or replace function public.llmc_merge(p_new jsonb, p_old jsonb)
returns jsonb
language plpgsql immutable
set search_path = ''
as $$
declare
  v_max  constant integer[] := public.llmc_max_points();
  a      jsonb;
  b      jsonb;
  v_days jsonb := '{}'::jsonb;
  s_new  jsonb := p_new -> 'streak';
  s_old  jsonb := p_old -> 'streak';
  v_name text;
  v_tag  integer;
begin
  for n in 1..21 loop
    a := p_new -> 'days' -> n::text;
    b := p_old -> 'days' -> n::text;
    exit when coalesce(a ->> 'done', '') <> 'true' and coalesce(b ->> 'done', '') <> 'true';
    v_days := v_days || jsonb_build_object(n::text, jsonb_build_object(
      'done', true,
      'stars', least(greatest(public.llmc_num(a, 'stars'), public.llmc_num(b, 'stars'), 1), 3),
      'best', least(greatest(public.llmc_num(a, 'best'), public.llmc_num(b, 'best')), v_max[n]),
      'accuracy', least(greatest(public.llmc_num(a, 'accuracy'), public.llmc_num(b, 'accuracy')), 100),
      'plays', least(greatest(public.llmc_num(a, 'plays'), public.llmc_num(b, 'plays'), 1), 9999),
      'last', greatest(public.llmc_date(a), public.llmc_date(b))
    ));
  end loop;

  -- the most recent streak wins
  if coalesce(public.llmc_date(s_new), '') < coalesce(public.llmc_date(s_old), '')
     or (public.llmc_date(s_new) = public.llmc_date(s_old) and public.llmc_num(s_new, 'count') < public.llmc_num(s_old, 'count')) then
    s_new := s_old;
  end if;

  v_name := coalesce(nullif(left(p_new ->> 'codename', 40), ''), nullif(left(p_old ->> 'codename', 40), ''), '');
  v_tag := coalesce(nullif(public.llmc_num(p_new, 'tag'), 0), nullif(public.llmc_num(p_old, 'tag'), 0), 10);

  return jsonb_build_object(
    'days', v_days,
    'streak', jsonb_build_object('count', least(public.llmc_num(s_new, 'count'), 3650), 'last', public.llmc_date(s_new)),
    'codename', case when v_name ~ '^[A-Z][a-z]+ [A-Z][a-z]+$' then v_name else '' end,
    'tag', least(greatest(v_tag, 10), 99)
  );
end;
$$;

-- Write down something fishy about a player. The same thing is only written once, and never more than
-- 30 a day for one player or 2,000 a day in total.
create or replace function public.llmc_note(p_player uuid, p_what text, p_detail text, p_hide boolean)
returns void
language plpgsql
set search_path = ''
as $$
begin
  if exists (select 1 from public.llmc_warnings w
              where w.player_id = p_player and w.what = p_what and w.detail is not distinct from p_detail) then
    return;
  end if;
  if (select count(*) from public.llmc_warnings w where w.player_id = p_player and w.at > now() - interval '1 day') < 30
     and (select count(*) from public.llmc_warnings w where w.at > now() - interval '1 day') < 2000 then
    insert into public.llmc_warnings (codename, what, detail, player_id)
      select p.codename, p_what, p_detail, p.id from public.llmc_players p where p.id = p_player;
  end if;
  update public.llmc_players p
     set warnings = p.warnings + 1, last_warning = p_what || ': ' || p_detail, hidden = p.hidden or p_hide
   where p.id = p_player;
end;
$$;

-- True when a save can't be accepted. The course never sends such a thing, so it's also written down,
-- up to 100 times a day.
create or replace function public.llmc_refused(p_code text, p_name text, p_progress jsonb)
returns boolean
language plpgsql
set search_path = ''
as $$
declare
  v_hash   text := public.llmc_code_hash(p_code);
  v_what   text;
  v_detail text;
begin
  if v_hash is null then
    v_what := 'Refused: broken save code';
  elsif p_progress is null or jsonb_typeof(p_progress) <> 'object' or octet_length(p_progress::text) > 20000 then
    v_what := 'Refused: junk instead of progress';
  elsif not public.llmc_codename_ok(p_name) then
    v_what := 'Refused: a codename the course never gives';
    v_detail := left(p_name, 60);
  elsif not exists (select 1 from public.llmc_players p where p.code_hash = v_hash)
    and ((select count(*) from public.llmc_players p where p.joined > now() - interval '1 hour') >= 1000
         or (select count(*) from public.llmc_players) >= 100000) then
    v_what := 'Refused: flood of new players';
    v_detail := 'more than 1,000 in an hour, or 100,000 in total';
  else
    return false;
  end if;

  if (select count(*) from public.llmc_warnings w where w.player_id is null and w.at > now() - interval '1 day') < 100
     and not exists (select 1 from public.llmc_warnings w
                      where w.player_id is null and w.at > now() - interval '1 hour'
                        and w.what = v_what and w.detail is not distinct from v_detail) then
    insert into public.llmc_warnings (what, detail) values (v_what, v_detail);
  end if;
  return true;
end;
$$;

-- What a player's own Settings page may show: whether a name is saved, and v•••@gmail.com.
create or replace function public.llmc_details(p_player uuid)
returns jsonb
language sql stable
set search_path = ''
as $$
  select jsonb_build_object('name', p.real_name is not null,
                            'email', left(p.email, 1) || '•••@' || split_part(p.email, '@', 2))
  from public.llmc_players p
  where p.id = p_player and p.agreed_at is not null;
$$;

-- Save a player's progress, note anything fishy, and return the player.
create or replace function public.llmc_store(p_code text, p_name text, p_progress jsonb)
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  v_hash     text := public.llmc_code_hash(p_code);
  v_max      constant integer[] := public.llmc_max_points();
  v_id       uuid;
  v_first    boolean;
  v_old      public.llmc_players%rowtype;
  v_progress jsonb;
  v_points   integer;
  v_stars    integer;
  v_days     integer;
  v_new      integer;
  v_burst    integer := 0;
  v_burst_at timestamptz := now();
  v_day      jsonb;
  v_over     integer[] := '{}';
  v_skipped  integer[] := '{}';
  v_unknown  integer[] := '{}';
begin
  insert into public.llmc_players (codename, code_hash) values (p_name, v_hash) on conflict (code_hash) do nothing;
  v_first := found;
  select * into v_old from public.llmc_players p where p.code_hash = v_hash for update;
  v_id := v_old.id;

  v_progress := public.llmc_merge(p_progress, v_old.progress);
  select coalesce(sum((d.value ->> 'best')::integer), 0), coalesce(sum((d.value ->> 'stars')::integer), 0), count(*)
    into v_points, v_stars, v_days
    from jsonb_each(v_progress -> 'days') d;

  -- How many days were finished in the last ten minutes, without the ones that arrive in one big save.
  v_new := v_days - v_old.days;
  if now() - v_old.burst_at <= interval '10 minutes' then
    v_burst := v_old.burst_days;
    v_burst_at := v_old.burst_at;
  end if;
  if not v_first and v_new < 5 then
    v_burst := v_burst + v_new;
  end if;

  update public.llmc_players p
     set codename = p_name,
         points = v_points,
         stars = v_stars,
         days = v_days,
         streak = public.llmc_num(v_progress -> 'streak', 'count'),
         progress = v_progress,
         points_at = case when v_points > p.points then now() else p.points_at end,
         burst_days = v_burst,
         burst_at = v_burst_at,
         last_seen = now()
   where p.id = v_id;

  -- Things the course never sends: someone changed the numbers.
  for n in 1..40 loop
    v_day := p_progress -> 'days' -> n::text;
    continue when coalesce(v_day ->> 'done', '') <> 'true';
    if n > 21 then
      v_unknown := v_unknown || n;
    elsif public.llmc_num(v_day, 'best') > v_max[n] or public.llmc_num(v_day, 'stars') > 3 then
      v_over := v_over || n;
    elsif not (v_progress -> 'days') ? n::text then
      v_skipped := v_skipped || n;
    end if;
  end loop;
  if v_over <> '{}' then
    v_day := p_progress -> 'days' -> v_over[1]::text;
    perform public.llmc_note(v_id, 'Impossible score', format('%s points and %s stars on day %s, where %s and 3 is the most (days: %s)',
      public.llmc_num(v_day, 'best'), public.llmc_num(v_day, 'stars'), v_over[1], v_max[v_over[1]], array_to_string(v_over, ', ')), true);
  end if;
  if v_skipped <> '{}' then
    perform public.llmc_note(v_id, 'Skipped days', format('finished day %s without the days before', array_to_string(v_skipped, ', ')), true);
  end if;
  if v_unknown <> '{}' then
    perform public.llmc_note(v_id, 'Day that does not exist', format('day %s', array_to_string(v_unknown, ', ')), true);
  end if;

  -- Things that are odd, but can be honest.
  if v_new >= 5 then
    perform public.llmc_note(v_id, 'Many days at once', format('%s new days in one save. Normal if they played before the leaderboard started, or without internet', v_new), false);
  elsif v_new > 0 and v_burst >= 5 then
    perform public.llmc_note(v_id, 'Too fast', format('5 or more days within 10 minutes, from %s UTC', to_char(v_burst_at at time zone 'UTC', 'YYYY-MM-DD HH24:MI')), false);
  end if;

  -- Names and emails are wiped a year after someone last played. Old warnings go too.
  update public.llmc_players p
     set real_name = null, email = null, agreed_at = null, agreed_to = null
   where p.id in (select q.id from public.llmc_players q
                   where q.agreed_at is not null and q.last_seen < now() - interval '1 year'
                   for update skip locked);
  delete from public.llmc_warnings w where w.at < now() - interval '1 year';
  delete from public.llmc_deleted d where d.at < now() - interval '1 year';

  return v_id;
end;
$$;

/* ------------- the functions the website is allowed to call ---------- */

-- Save this player's progress. Returns it merged with what was saved before.
create or replace function public.llmc_save(p_code text, p_name text, p_progress jsonb)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if exists (select 1 from public.llmc_deleted d where d.code_hash = public.llmc_code_hash(p_code)) then
    return jsonb_build_object('status', 'deleted');
  end if;
  if public.llmc_refused(p_code, p_name, p_progress) then
    return jsonb_build_object('status', 'refused');
  end if;
  v_id := public.llmc_store(p_code, p_name, p_progress);
  return (select jsonb_build_object('status', 'saved', 'progress', p.progress, 'details', public.llmc_details(p.id))
            from public.llmc_players p where p.id = v_id);
end;
$$;

-- Read the progress saved under a save code.
create or replace function public.llmc_load(p_code text)
returns jsonb
language sql stable security definer
set search_path = ''
as $$
  select jsonb_build_object('progress', p.progress, 'details', public.llmc_details(p.id))
  from public.llmc_players p
  where p.code_hash = public.llmc_code_hash(p_code);
$$;

-- An adult who agreed adds a name, an email, or both. p_agreed is the date of the privacy note.
-- Leaving one of them empty keeps what was there.
create or replace function public.llmc_sign(p_code text, p_name text, p_real_name text, p_email text, p_agreed text, p_progress jsonb)
returns jsonb
language plpgsql security definer
set search_path = ''
as $$
declare
  -- A name or email may not start with = + - or @, so a spreadsheet never reads it as a formula.
  v_real   text := nullif(left(regexp_replace(btrim(regexp_replace(coalesce(p_real_name, ''), '[[:space:][:cntrl:]]+', ' ', 'g')), '^[-=+@ ]+', ''), 60), '');
  v_email  text := nullif(lower(btrim(coalesce(p_email, ''))), '');
  v_agreed text := nullif(left(btrim(coalesce(p_agreed, '')), 20), '');
  v_id     uuid;
begin
  if v_agreed is null then
    return jsonb_build_object('status', 'needs_consent');
  end if;
  if v_real is null and v_email is null then
    return jsonb_build_object('status', 'nothing');
  end if;
  if v_email is not null and (length(v_email) > 254 or v_email !~ '^[^-=+@[:space:][:cntrl:]][^@[:space:][:cntrl:]]*@[^@[:space:][:cntrl:]]+[.][^@.[:space:][:cntrl:]]{2,}$') then
    return jsonb_build_object('status', 'bad_email');
  end if;
  if exists (select 1 from public.llmc_deleted d where d.code_hash = public.llmc_code_hash(p_code)) then
    return jsonb_build_object('status', 'deleted');
  end if;
  if public.llmc_refused(p_code, p_name, p_progress) then
    return jsonb_build_object('status', 'refused');
  end if;

  v_id := public.llmc_store(p_code, p_name, p_progress);
  update public.llmc_players p
     set real_name = coalesce(v_real, p.real_name),
         email = coalesce(v_email, p.email),
         agreed_at = now(),
         agreed_to = v_agreed
   where p.id = v_id;
  return (select jsonb_build_object('status', 'saved', 'progress', p.progress, 'details', public.llmc_details(p.id))
            from public.llmc_players p where p.id = v_id);
end;
$$;

-- Take back the agreement: the name and email are deleted, the scores stay under the codename.
create or replace function public.llmc_forget(p_code text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
begin
  update public.llmc_players p
     set real_name = null, email = null, agreed_at = null, agreed_to = null
   where p.code_hash = public.llmc_code_hash(p_code);
  return found;
end;
$$;

-- Delete a player: scores, progress, name and email. p_moved is for a device that now uses another save code:
-- then the old code may be used again, in case it's still in use somewhere else.
create or replace function public.llmc_delete(p_code text, p_moved boolean default false)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_found boolean;
begin
  delete from public.llmc_players p where p.code_hash = public.llmc_code_hash(p_code);
  v_found := found;
  if v_found and p_moved then
    delete from public.llmc_deleted d where d.code_hash = public.llmc_code_hash(p_code);
  end if;
  return v_found;
end;
$$;

create or replace function public.llmc_leaderboard(p_limit integer default 10, p_code text default null)
returns table (name text, points integer, stars integer, days integer, me boolean)
language sql stable security definer
set search_path = ''
as $$
  select p.codename, p.points, p.stars, p.days, p.code_hash is not distinct from public.llmc_code_hash(p_code) as me
  from public.llmc_players p
  where p.days > 0 and not p.hidden
  order by p.points desc, p.points_at asc
  limit least(greatest(coalesce(p_limit, 10), 1), 50);
$$;

create or replace function public.llmc_rank(p_code text)
returns integer
language sql stable security definer
set search_path = ''
as $$
  select (select count(*)::integer + 1 from public.llmc_players o
           where o.days > 0 and not o.hidden
             and (o.points > p.points or (o.points = p.points and o.points_at < p.points_at)))
  from public.llmc_players p
  where p.code_hash = public.llmc_code_hash(p_code) and p.days > 0 and not p.hidden;
$$;

/* ----------------------------- access -------------------------------- */

revoke all on function
  public.llmc_max_points(), public.llmc_codename_ok(text), public.llmc_code_hash(text), public.llmc_num(jsonb, text),
  public.llmc_date(jsonb), public.llmc_merge(jsonb, jsonb), public.llmc_note(uuid, text, text, boolean),
  public.llmc_remember_delete(), public.llmc_refused(text, text, jsonb), public.llmc_details(uuid), public.llmc_store(text, text, jsonb),
  public.llmc_save(text, text, jsonb), public.llmc_load(text), public.llmc_sign(text, text, text, text, text, jsonb),
  public.llmc_forget(text), public.llmc_delete(text, boolean), public.llmc_leaderboard(integer, text), public.llmc_rank(text)
from public, anon, authenticated;

grant execute on function
  public.llmc_save(text, text, jsonb),
  public.llmc_load(text),
  public.llmc_sign(text, text, text, text, text, jsonb),
  public.llmc_forget(text),
  public.llmc_delete(text, boolean),
  public.llmc_leaderboard(integer, text),
  public.llmc_rank(text)
to anon, authenticated;

select 'All set. The Morse course can use this database now.' as result;
