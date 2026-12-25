import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { newestCardDate, speakingEvents, writings, testimonials } from '../../constants'
import SectionHeading from '../SectionHeading'
import { safeUrl } from '../../utils/safeUrl'

interface MediumPost {
  title: string
  link: string
  pubDate: string
}

/** The feed sends titles with HTML entities in them, such as &amp; */
const decode = (html: string) =>
  new DOMParser().parseFromString(html, 'text/html').documentElement.textContent ?? html

/** rss2json sends "2026-08-31 20:14:15" in UTC */
const toDate = (d: string) => new Date(`${d.replace(' ', 'T')}Z`)

export default function Voice() {
  const [mediumPosts, setMediumPosts] = useState<MediumPost[]>([])

  useEffect(() => {
    // Medium RSS via public CORS proxy — silently falls back to static list
    const rssUrl = 'https://medium.com/feed/@vivenkumarXR'
    const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}&count=3`
    fetch(proxyUrl)
      .then((r) => r.json())
      .then((data) => {
        if (data.items) {
          setMediumPosts(
            data.items
              // only posts that are newer than the cards below
              .filter((item: { pubDate: string }) => toDate(item.pubDate) > new Date(newestCardDate))
              // links arrive via a third-party proxy — only http(s) survives
              .map((item: { title: string; link: string; pubDate: string }) => ({
                title: decode(item.title),
                link: safeUrl(item.link) as string,
                pubDate: toDate(item.pubDate).toLocaleDateString('en-US', {
                  month: 'short',
                  year: 'numeric',
                }),
              }))
              .filter((p: MediumPost) => p.link !== null)
          )
        }
      })
      .catch(() => {})
  }, [])

  const quote = testimonials[0]

  return (
    <section id="voice" className="px-6 sm:px-12 lg:px-16 py-24 lg:py-32">
      <SectionHeading index="05" kicker="On stage & in writing" title="Voice" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
        {/* ————— speaking ————— */}
        <div>
          <p className="font-mono text-xs lg:text-[10px] tracking-[0.3em] text-[#ccff00] mb-8">ON STAGE</p>
          <div className="flex flex-col hairline-t">
            {speakingEvents.map((ev, i) => {
              const link = 'link' in ev ? (ev.link as string) : undefined
              return (
                <motion.div
                  key={ev.event}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="py-6 hairline-b group"
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className="font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93]">
                      {ev.type.toUpperCase()}
                      {ev.date && ` · ${ev.date}`}
                    </span>
                    {link && (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tap font-mono text-xs lg:text-[10px] tracking-[0.2em] text-[#ccff00] hover:text-[#f2f0ea] transition-colors whitespace-nowrap"
                        data-cursor="PLAY"
                      >
                        WATCH ↗
                      </a>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#f2f0ea] group-hover:text-[#ccff00] transition-colors">
                    {ev.event}
                  </h3>
                  <p className="mt-1 text-sm text-[#8a8a93] italic">"{ev.topic}"</p>
                  <p className="mt-2 text-sm text-[#8a8a93] leading-relaxed">{ev.description}</p>
                </motion.div>
              )
            })}
          </div>
          <a
            href="mailto:vivek.kumar2154@gmail.com?subject=Speaking%20Inquiry"
            className="inline-block mt-8 px-6 py-3 border border-[#ccff00] text-[#ccff00] font-mono text-xs tracking-[0.2em] hover:bg-[#ccff00] hover:text-[#050505] transition-colors"
            data-cursor="MAIL"
          >
            INVITE ME TO SPEAK →
          </a>
        </div>

        {/* ————— writing ————— */}
        <div>
          <div className="flex items-baseline justify-between mb-8">
            <p className="font-mono text-xs lg:text-[10px] tracking-[0.3em] text-[#ccff00]">IN WRITING</p>
            <a
              href="https://medium.com/@vivenkumarXR"
              target="_blank"
              rel="noopener noreferrer"
              className="tap font-mono text-xs lg:text-[10px] tracking-[0.2em] text-[#8a8a93] hover:text-[#ccff00] transition-colors"
            >
              MEDIUM ↗
            </a>
          </div>

          {/* live from medium */}
          {mediumPosts.length > 0 && (
            <div className="mb-8 border border-[rgba(204,255,0,0.25)] bg-[#0c0c0e] p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="live-dot inline-block w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
                <span className="font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#ccff00]">
                  LATEST FROM MEDIUM
                </span>
              </div>
              {mediumPosts.map((post) => (
                <a
                  key={post.link}
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-baseline justify-between gap-4 py-2 hairline-b last:border-b-0 group"
                >
                  <span className="text-sm text-[#8a8a93] group-hover:text-[#f2f0ea] transition-colors line-clamp-1">
                    {post.title}
                  </span>
                  <span className="font-mono text-xs lg:text-[10px] text-[#8a8a93] whitespace-nowrap">
                    {post.pubDate}
                  </span>
                </a>
              ))}
            </div>
          )}

          <div className="flex flex-col hairline-t">
            {writings.map((article, i) => (
              <motion.a
                key={article.title}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="py-6 hairline-b group"
                data-cursor="READ"
              >
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <span className="font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93]">
                    {article.date.toUpperCase()} · {article.tags.join(' / ').toUpperCase()}
                  </span>
                  <span className="font-mono text-xs lg:text-[10px] text-[#8a8a93] group-hover:text-[#ccff00] transition-colors">
                    ↗
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#f2f0ea] group-hover:text-[#ccff00] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-[#8a8a93] leading-relaxed">{article.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* ————— pull-quote testimonial ————— */}
      {quote && (
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 lg:mt-32 max-w-4xl mx-auto text-center"
        >
          <span className="font-mono text-[#ccff00] text-4xl leading-none">"</span>
          <blockquote className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-light text-[#f2f0ea] leading-snug">
            {quote.testimonial}
          </blockquote>
          <figcaption className="mt-6 font-mono text-xs lg:text-[11px] tracking-[0.25em] text-[#8a8a93]">
            {quote.name.toUpperCase()} — {quote.role.toUpperCase()} · {quote.company.toUpperCase()}
          </figcaption>
        </motion.figure>
      )}
    </section>
  )
}
