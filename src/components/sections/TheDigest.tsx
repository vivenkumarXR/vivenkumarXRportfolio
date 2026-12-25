import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { safeUrl } from '../../utils/safeUrl'

const FEED_URL = 'https://raw.githubusercontent.com/vivenkumarXR/jetson-digest/main/digest.json'
const STALE_HOURS = 72

interface DigestItem {
  title: string
  url: string
  source?: string
}

interface Feed {
  updated: string | null
  telemetry?: { tokens_per_s?: number; temp_c?: number } | null
  items: DigestItem[]
}

type Status = 'loading' | 'live' | 'sleeping' | 'standby'

export default function TheDigest() {
  const [feed, setFeed] = useState<Feed | null>(null)
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    fetch(FEED_URL, { cache: 'no-store' })
      .then((r) => r.json())
      .then((data: Feed) => {
        // feed content originates from scraped web pages — only keep http(s) links
        const items = (data.items ?? [])
          .map((it) => ({ ...it, url: safeUrl(it.url) }))
          .filter((it): it is DigestItem => it.url !== null)
        if (!data.updated || !items.length) {
          setStatus('standby')
          return
        }
        const ageHours = (Date.now() - new Date(data.updated).getTime()) / 3.6e6
        setFeed({ ...data, items })
        setStatus(ageHours > STALE_HOURS ? 'sleeping' : 'live')
      })
      .catch(() => setStatus('standby'))
  }, [])

  const lastRun =
    feed?.updated &&
    new Date(feed.updated).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    })

  const statusLine = {
    loading: { dot: '#8a8a93', text: 'CONNECTING…' },
    live: { dot: '#ccff00', text: `LIVE · LAST RUN ${lastRun} IST · LOCAL LLM · NO CLOUD` },
    sleeping: { dot: '#8a8a93', text: `SLEEPING · LAST RUN ${lastRun} IST` },
    standby: { dot: '#8a8a93', text: 'STANDBY · FIRST PUBLIC RUN PENDING' },
  }[status]

  return (
    <section id="digest" className="px-6 sm:px-12 lg:px-16 pb-24 lg:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="border border-[rgba(242,240,234,0.12)] bg-[#0c0c0e]"
      >
        {/* header */}
        <div className="hairline-b px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#ccff00] mb-1">
              THE DIGEST
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-[#f2f0ea]">
              Curated by the Jetson on my desk
            </h3>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#8a8a93]">
            <span
              className={status === 'live' ? 'live-dot inline-block w-2 h-2 rounded-full' : 'inline-block w-2 h-2 rounded-full'}
              style={{ background: statusLine.dot }}
            />
            {statusLine.text}
          </div>
        </div>

        {/* body */}
        {status === 'live' || status === 'sleeping' ? (
          <div className="px-5 sm:px-8 py-2">
            {feed!.items.slice(0, 5).map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-baseline justify-between gap-4 py-3.5 hairline-b last:border-b-0 group"
                data-cursor="READ"
              >
                <span className="text-sm sm:text-base text-[#8a8a93] group-hover:text-[#f2f0ea] transition-colors leading-snug">
                  {item.title}
                </span>
                <span className="font-mono text-[10px] tracking-[0.15em] text-[#8a8a93] group-hover:text-[#ccff00] transition-colors whitespace-nowrap">
                  {(item.source || 'LINK').toUpperCase()} ↗
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className="px-5 sm:px-8 py-6">
            <p className="text-sm text-[#8a8a93] leading-relaxed max-w-2xl">
              Every morning, a local LLM on a Jetson Orin Nano reads the XR and Physical AI field,
              verifies every publish date, and pushes a digest to my Telegram and Discord — no
              cloud involved. Its public feed will appear here.
            </p>
          </div>
        )}

        {/* footer */}
        <div className="hairline-t px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <a
            href="https://medium.com/@vivenkumarXR/i-run-my-xr-physical-ai-digest-on-a-499-box-on-my-desk-no-cloud-623dc76ca87c"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors"
          >
            READ HOW IT WORKS ↗
          </a>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#8a8a93]">
            JETSON ORIN NANO · $499 BOX · ZERO CLOUD
          </span>
        </div>
      </motion.div>
    </section>
  )
}
