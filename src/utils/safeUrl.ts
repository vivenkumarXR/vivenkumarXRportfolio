/**
 * Gate for externally-sourced URLs (digest feed, RSS proxy) before they become hrefs.
 * Only http/https survive — javascript:, data:, vbscript: etc. are dropped.
 */
export function safeUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  try {
    const u = new URL(raw)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null
  } catch {
    return null
  }
}
