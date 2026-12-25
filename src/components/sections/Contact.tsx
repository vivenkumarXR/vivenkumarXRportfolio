import { useState } from 'react'
import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { socialLinks } from '../../constants'

const EMAIL = 'vivek.kumar2154@gmail.com'

const INTENTS = [
  {
    label: 'CONSULTING',
    subject: 'Consulting inquiry — XR / Physical AI',
    body: "Hi Vivek,\n\nWe're exploring an XR / Physical AI initiative and would like to talk.\n\nCompany:\nTimeline:\nWhat we're trying to build:\n",
  },
  {
    label: 'KEYNOTE',
    subject: 'Speaking inquiry — [event name]',
    body: 'Hi Vivek,\n\nWe would love to have you speak at our event.\n\nEvent:\nDate & location:\nAudience:\nTopic interest:\n',
  },
  {
    label: 'ADVISORY',
    subject: 'Technical advisory inquiry',
    body: 'Hi Vivek,\n\nWe are looking for ongoing technical advisory on XR / spatial computing.\n\nCompany:\nStage:\nWhere we need help:\n',
  },
  {
    label: 'MENTORSHIP',
    subject: 'Mentorship / XoRphilic',
    body: 'Hi Vivek,\n\nI came across your work and XoRphilic.\n\nWho I am:\nWhat I am building / learning:\nWhat I would love guidance on:\n',
  },
]

const SOCIALS = [
  { label: 'GITHUB', href: socialLinks.github },
  { label: 'LINKEDIN', href: socialLinks.linkedin },
  { label: 'X / TWITTER', href: socialLinks.twitter },
  { label: 'MEDIUM', href: socialLinks.medium },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard blocked — fall back to mailto
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const mailto = (subject: string, body: string) =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  return (
    <section id="contact" className="relative min-h-screen flex flex-col justify-between pt-24 lg:pt-32">
      <div className="px-6 sm:px-12 lg:px-16">
        {/* header row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-baseline gap-4 hairline-b pb-4"
        >
          <span className="font-mono text-xs text-[#ccff00] tracking-widest">07</span>
          <span className="font-mono text-xs text-[#8a8a93] tracking-[0.25em] uppercase">Contact</span>
          <span className="ml-auto flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#8a8a93]">
            <span className="live-dot inline-block shrink-0 w-2 h-2 rounded-full bg-[#ccff00]" />
            AVAILABLE
          </span>
        </motion.div>

        {/* giant headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 lg:mt-16 text-[clamp(2.2rem,7vw,6.5rem)] font-bold uppercase tracking-tight leading-[0.95] text-[#f2f0ea] max-w-6xl"
        >
          Let's build something
          <br />
          people can <span className="text-outline">step inside</span>.
        </motion.h2>

        {/* intent chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-12 lg:mt-16"
        >
          <p className="font-mono text-xs lg:text-[10px] tracking-[0.3em] text-[#8a8a93] mb-4">
            PICK AN INTENT — YOUR MAIL APP OPENS PRE-FILLED
          </p>
          <div className="flex flex-wrap gap-3">
            {INTENTS.map((intent) => (
              <a
                key={intent.label}
                href={mailto(intent.subject, intent.body)}
                className="px-5 sm:px-7 py-3 border border-[rgba(242,240,234,0.2)] font-mono text-xs tracking-[0.2em] text-[#f2f0ea] hover:border-[#ccff00] hover:text-[#ccff00] transition-colors"
                data-cursor="MAIL"
              >
                {intent.label} ↗
              </a>
            ))}
          </div>
        </motion.div>

        {/* email row: copy button + QR */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-14 lg:mt-20 flex flex-col md:flex-row md:items-end justify-between gap-10"
        >
          <div>
            <p className="font-mono text-xs lg:text-[10px] tracking-[0.3em] text-[#8a8a93] mb-3">
              OR JUST GRAB THE ADDRESS
            </p>
            <button
              onClick={copyEmail}
              className="group text-left"
              data-cursor={copied ? '✓' : 'COPY'}
            >
              <span className="text-xl sm:text-3xl lg:text-4xl font-bold text-[#f2f0ea] group-hover:text-[#ccff00] transition-colors break-all">
                {EMAIL}
              </span>
              <span className="block mt-2 font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93]">
                {copied ? (
                  <span className="text-[#ccff00]">COPIED TO CLIPBOARD ✓</span>
                ) : (
                  'CLICK TO COPY'
                )}
              </span>
            </button>
            <p className="mt-6 font-mono text-xs lg:text-[11px] tracking-[0.15em] text-[#8a8a93]">
              TIMEZONE — IST (UTC+5:30) · TYPICAL RESPONSE — WITHIN 48H
            </p>
          </div>

          {/* QR → LinkedIn (for conference screens) */}
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#f2f0ea]">
              <QRCodeSVG
                value={socialLinks.linkedin}
                size={92}
                bgColor="#f2f0ea"
                fgColor="#050505"
                title="QR code that opens my LinkedIn profile"
              />
            </div>
            <p className="font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93] leading-relaxed">
              SCAN →<br />LINKEDIN
            </p>
          </div>
        </motion.div>
      </div>

      {/* footer */}
      <div className="mt-20 hairline-t">
        <div className="px-6 sm:px-12 lg:px-16 py-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="tap font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors"
              >
                {s.label} ↗
              </a>
            ))}
          </div>
          <p className="font-mono text-xs lg:text-[10px] lg:leading-5 tracking-[0.2em] text-[#8a8a93] md:text-right">
            © 2026 VIVEK KUMAR YADAV · <span className="text-[#ccff00]">@VIVENKUMARXR</span> EVERYWHERE · BUILT WITH REACT + THREE.JS · v2.0
            <br />
            GLOBE MODEL:{' '}
            <a
              href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ccff00] transition-colors"
            >
              STYLIZED PLANET BY CMZW
            </a>
            ,{' '}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ccff00] transition-colors"
            >
              CC BY 4.0
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
