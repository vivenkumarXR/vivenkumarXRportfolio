// Let's Learn Morse Code: Blackout
// Looks for mistakes in an email address without sending anything to it.
// It finds bad spelling and domains that can't receive mail. It can't tell whether
// one particular mailbox exists, because mail servers don't say.

const KNOWN = new Set(
  ("gmail.com googlemail.com yahoo.com yahoo.co.in yahoo.in ymail.com rocketmail.com outlook.com outlook.in hotmail.com live.com live.in msn.com " +
    "icloud.com me.com mac.com rediffmail.com proton.me protonmail.com pm.me zoho.com zoho.in zohomail.com zohomail.in aol.com gmx.com gmx.de gmx.net " +
    "web.de t-online.de mail.com email.com yandex.com fastmail.com qq.com 163.com").split(" ")
);
// Only these are offered as a correction.
const LIKELY = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "icloud.com", "rediffmail.com", "protonmail.com"];

// How many typing slips apart two words are (a swap of two neighbours counts as one).
function slips(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + same);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

function split(raw) {
  const email = String(raw || "").trim().toLowerCase();
  const at = email.lastIndexOf("@");
  const local = email.slice(0, at);
  let domain = "";
  try {
    domain = new URL(`http://${email.slice(at + 1)}`).hostname;
  } catch {}
  const ok =
    at > 0 &&
    email.length <= 254 &&
    local.length <= 64 &&
    /^[^\s@,;:<>()[\]"\\]+$/.test(local) &&
    !/^\.|\.\.|\.$/.test(local) &&
    /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(domain);
  return ok ? { email: `${local}@${domain}`, local, domain } : null;
}

// Asks a public address book of the internet whether mail for this domain goes anywhere.
// Only the part after the @ is sent. Returns true, false, or null if it can't be checked.
async function canReceiveMail(domain) {
  const name = encodeURIComponent(domain);
  for (const url of [`https://dns.google/resolve?name=${name}&type=MX`, `https://cloudflare-dns.com/dns-query?name=${name}&type=MX`]) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    try {
      const res = await fetch(url, { headers: { accept: "application/dns-json" }, signal: ctrl.signal });
      const data = await res.json();
      if (data.Status === 3) return false;
      if (data.Status === 0) return (data.Answer || []).some((a) => a.type === 15 && !/\s\.$/.test(a.data));
    } catch {
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

// "stop": it can't be an email. "warn": it looks wrong, but the player may know better. "ok": nothing found.
// Without `lookup` nothing is sent anywhere, so it only finds bad spelling.
export async function checkEmail(raw, lookup = true) {
  const parts = split(raw);
  if (!parts) return { level: "stop", message: "Please check your email. It should look like name@example.com." };
  const { email, local, domain } = parts;
  if (KNOWN.has(domain)) return { level: "ok", email };
  const works = lookup ? await canReceiveMail(domain) : null;
  const near = LIKELY.map((d) => [d, slips(domain, d)]).sort((a, b) => a[1] - b[1])[0];
  const suggestion = near[1] <= (works === false ? 2 : 1) ? `${local}@${near[0]}` : null;
  if (works === false) return { level: "warn", email, suggestion, message: `Please check your email. ${domain} can't receive mail.` };
  if (suggestion) return { level: "warn", email, suggestion, message: "Please check your email." };
  return { level: "ok", email };
}
