// Let's Learn Morse Code: Blackout
// Online saving, the leaderboard and Grandpa's logbook, through Supabase's REST API.
// Everything here fails quietly: the course always works offline.

import { CLOUD } from "./config.js?v=22";
import * as store from "./store.js?v=22";

export const enabled = () => !!(CLOUD.url && CLOUD.key);

function headers() {
  const h = { "Content-Type": "application/json", apikey: CLOUD.key };
  // Older "anon" keys are JWTs and also go in the Authorization header.
  if (!CLOUD.key.startsWith("sb_")) h.Authorization = `Bearer ${CLOUD.key}`;
  return h;
}

async function rpc(fn, args, timeoutMs = 8000) {
  if (!enabled()) throw new Error("offline");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${CLOUD.url.replace(/\/+$/, "")}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(args),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`${fn} failed (${res.status})`);
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } finally {
    clearTimeout(timer);
  }
}

const player = (state) => ({ p_code: state.saveCode, p_name: store.publicName(state), p_progress: store.progress(state) });

let pushing = null;

// Save this player's progress. The database keeps the best of every device and sends it back,
// so this also brings in days finished somewhere else. Safe to call often.
export function push(state) {
  if (!enabled() || state.cloud.off || (!store.totals(state).done && !state.details)) return Promise.resolve(false);
  if (pushing) return pushing;
  const rev = state.cloud.rev;
  pushing = rpc("llmc_save", player(state))
    .then((data) => {
      if (data && data.status === "deleted") {
        store.goOffline(state);
        return false;
      }
      if (!data || !data.progress) throw new Error("not saved");
      store.absorb(state, data.progress);
      state.details = data.details || null;
      state.cloud.pending = state.cloud.rev !== rev;
      state.cloud.last = new Date().toISOString();
      store.save(state);
      return true;
    })
    .catch(() => {
      state.cloud.pending = true;
      store.save(state);
      return false;
    })
    .finally(() => {
      pushing = null;
    });
  return pushing;
}

// An adult signs the logbook. `agreed` is the date of the privacy note they said yes to.
// The database never sends a name or email back, only a hint like v•••@gmail.com.
export async function sign(state, { name, email, agreed }) {
  if (pushing) await pushing;
  return rpc("llmc_sign", { ...player(state), p_real_name: name, p_email: email, p_agreed: agreed }, 12000);
}

// Delete the name and email, keep the scores.
export async function forget(state) {
  if (pushing) await pushing;
  return rpc("llmc_forget", { p_code: state.saveCode });
}

export async function leaderboard(state, limit = 10) {
  const rows = await rpc("llmc_leaderboard", { p_limit: limit, p_code: state.cloud.last ? state.saveCode : null });
  return Array.isArray(rows) ? rows : [];
}

export async function rank(state) {
  const r = await rpc("llmc_rank", { p_code: state.saveCode });
  return typeof r === "number" ? r : null;
}

// Load progress saved under another device's save code.
export async function pull(code) {
  return rpc("llmc_load", { p_code: store.cleanCode(code) });
}

// Delete everything saved online under a save code. `moved` means this device now uses another code.
export async function remove(code, moved = false) {
  if (pushing) await pushing;
  return rpc("llmc_delete", { p_code: code, p_moved: moved });
}
