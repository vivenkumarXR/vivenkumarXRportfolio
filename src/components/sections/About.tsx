import { motion } from 'framer-motion'
import { aboutText, certifications } from '../../constants'
import { useLanguage } from '../../hooks/useLanguage'
import SectionHeading from '../SectionHeading'

const DOMAINS = [
  { title: 'XR SOLUTION ARCHITECTURE', desc: 'Enterprise XR design — OpenXR, HoloLens, Quest, WebXR pipelines' },
  { title: 'UNITY & WEBXR', desc: 'Certified Unity dev — VR, AR, real-time 3D, performance-optimized' },
  { title: 'PHYSICAL AI & EDGE', desc: 'Local LLMs on Jetson, voice AI agents, edge inference pipelines' },
  { title: 'DIGITAL TWIN & IOT', desc: 'NVIDIA Omniverse, OpenUSD, Firebase, real-time AR overlays' },
]

export default function About() {
  const { lang } = useLanguage()

  return (
    <section id="about" className="px-6 sm:px-12 lg:px-16 py-24 lg:py-32">
      <SectionHeading index="03" kicker="Who I am" title="About" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* portrait panel */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4"
        >
          <div className="relative border border-[rgba(242,240,234,0.12)] bg-[#0c0c0e] overflow-hidden">
            {/* backdrop grid */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(204,255,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(204,255,0,0.05) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <img
              src="/me/vivek.png"
              alt="Vivek Kumar Yadav"
              width={438}
              height={397}
              loading="lazy"
              decoding="async"
              className="relative w-full h-auto object-contain pt-8"
              style={{ filter: 'grayscale(0.7) contrast(1.05)' }}
            />
            <div className="relative hairline-t px-4 py-3 bg-[#0c0c0e]">
              <span className="font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#ccff00]">
                VIVEK KUMAR YADAV
              </span>
            </div>
          </div>
        </motion.div>

        {/* story */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-8"
        >
          <p className="text-lg sm:text-xl lg:text-2xl font-light text-[#f2f0ea] leading-relaxed">
            {aboutText[lang]}
          </p>

          {/* domains */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[rgba(242,240,234,0.09)] border border-[rgba(242,240,234,0.09)]">
            {DOMAINS.map((d, i) => (
              <div key={d.title} className="bg-[#050505] p-5 hover:bg-[#0c0c0e] transition-colors">
                <span className="font-mono text-xs lg:text-[10px] text-[#ccff00] tracking-widest">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-mono text-xs tracking-[0.15em] text-[#f2f0ea]">{d.title}</h3>
                <p className="mt-2 text-sm text-[#8a8a93] leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>

          {/* XoRphilic community */}
          <div className="mt-10 border border-[rgba(242,240,234,0.12)] bg-[#0c0c0e] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <img
              src="/xorphilic.jpg"
              alt="XoRphilic logo"
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
              className="w-16 h-16 rounded-full border border-[rgba(242,240,234,0.15)] shrink-0"
            />
            <div className="flex-1">
              <p className="font-mono text-xs lg:text-[10px] tracking-[0.3em] text-[#ccff00] mb-1.5">COMMUNITY</p>
              <h3 className="text-lg font-bold text-[#f2f0ea]">XoRphilic</h3>
              <p className="mt-1 text-sm text-[#8a8a93] leading-relaxed">
                Founder — student XR community · 1000+ learners mentored into XR development
              </p>
            </div>
            <div className="flex sm:flex-col flex-wrap gap-x-5 gap-y-2 sm:items-end">
              <a
                href="https://www.youtube.com/@xorphilic9923"
                target="_blank"
                rel="noopener noreferrer"
                className="tap font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors"
              >
                YOUTUBE ↗
              </a>
              <a
                href="https://www.linkedin.com/company/47589530/"
                target="_blank"
                rel="noopener noreferrer"
                className="tap font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors"
              >
                LINKEDIN ↗
              </a>
              <a
                href="https://www.instagram.com/xorphilic/"
                target="_blank"
                rel="noopener noreferrer"
                className="tap font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors"
              >
                INSTAGRAM ↗
              </a>
            </div>
          </div>

          {/* certifications strip */}
          <div className="mt-10">
            <p className="font-mono text-xs lg:text-[10px] tracking-[0.3em] text-[#8a8a93] mb-4">
              CERTIFICATIONS
            </p>
            <div className="flex flex-col">
              {certifications.map((c) => (
                <div
                  key={c.title}
                  className="flex items-baseline justify-between gap-4 py-2.5 hairline-b font-mono text-xs"
                >
                  <span className="text-[#f2f0ea]">{c.title}</span>
                  <span className="text-[#8a8a93] whitespace-nowrap">
                    {c.year ? `${c.issuer} · ${c.year}` : c.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
