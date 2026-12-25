import { useEffect, useState } from 'react'
import { safeUrl } from '../utils/safeUrl'

const FEED_URL = 'https://raw.githubusercontent.com/vivenkumarXR/jetson-digest/main/digest.json'
const STALE_HOURS = 72

export interface DigestItem {
  title: string
  url: string
  source?: string
}

export type DigestStatus = 'loading' | 'live' | 'sleeping' | 'standby'

export interface Digest {
  status: DigestStatus
  items: DigestItem[]
  /** e.g. "08 SEPT, 07:01 AM", in IST */
  lastRun: string | null
  telemetry: { tokensPerS: number | null; tempC: number | null }
}

const EMPTY: Digest = {
  status: 'loading',
  items: [],
  lastRun: null,
  telemetry: { tokensPerS: null, tempC: null },
}

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null)

async function loadDigest(): Promise<Digest> {
  const standby: Digest = { ...EMPTY, status: 'standby' }
  try {
    const data = await (await fetch(FEED_URL, { cache: 'no-store' })).json()
    // feed content originates from scraped web pages — only keep http(s) links
    const items = ((data.items ?? []) as DigestItem[])
      .map((it) => ({ ...it, url: safeUrl(it.url) }))
      .filter((it): it is DigestItem => it.url !== null)
    if (!data.updated || !items.length) return standby
    const updated = new Date(data.updated)
    const ageHours = (Date.now() - updated.getTime()) / 3.6e6
    return {
      status: ageHours > STALE_HOURS ? 'sleeping' : 'live',
      items,
      lastRun: updated
        .toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        })
        .toUpperCase(),
      telemetry: { tokensPerS: num(data.telemetry?.tokens_per_s), tempC: num(data.telemetry?.temp_c) },
    }
  } catch {
    return standby
  }
}

// one request per visit, shared by the digest card and the 3D scene
let request: Promise<Digest> | null = null

export function useDigest(): Digest {
  const [digest, setDigest] = useState<Digest>(EMPTY)
  useEffect(() => {
    let alive = true
    request ??= loadDigest()
    request.then((d) => alive && setDigest(d))
    return () => {
      alive = false
    }
  }, [])
  return digest
}
