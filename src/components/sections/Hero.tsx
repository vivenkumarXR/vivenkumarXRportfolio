import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

const Planet = lazy(() => import('../canvas/Planet'))

const STATS = [
  { value: '7+', label: 'YRS IN XR' },
  { value: '1000+', label: 'MENTORED' },
  { value: '6', label: 'CERTIFICATIONS' },
  { value: '3', label: 'ENTERPRISE EMPLOYERS' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* vertical hairline grid */}
      <div className="absolute inset-0 pointer-events-none hidden sm:block" aria-hidden>
        <div className="absolute top-0 bottom-0 left-1/3 w-px bg-[rgba(242,240,234,0.05)]" />
        <div className="absolute top-0 bottom-0 left-2/3 w-px bg-[rgba(242,240,234,0.05)]" />
      </div>

      {/* the globe — owns the right side (desktop) */}
      <div
        className="hidden lg:block absolute top-0 right-[4%] h-full w-[52%] z-0"
        data-cursor="DRAG"
      >
        <Suspense fallback={null}>
          <Planet />
        </Suspense>
      </div>

      {/* content */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16 pt-32 pb-10 flex-1 flex flex-col justify-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] sm:text-xs tracking-[0.3em] text-[#8a8a93] mb-6"
        >
          XR SOLUTION ARCHITECT · FOUNDER — XORPHILIC
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-bold uppercase tracking-tight leading-[0.88] text-[clamp(3.2rem,11.5vw,10.5rem)] text-[#f2f0ea]"
        >
          Vivek
          <br />
          Kumar
          <br />
          <span className="text-outline">Yadav</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 max-w-xl text-lg sm:text-2xl font-light text-[#8a8a93] leading-relaxed"
        >
          I don't just build XR —{' '}
          <span className="text-[#f2f0ea]">I build Intelligent Digital Ecosystems.</span>
        </motion.p>

        {/* status line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-8 flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.2em] text-[#8a8a93]"
        >
          <span className="live-dot inline-block w-2 h-2 rounded-full bg-[#ccff00]" />
          <span>
            OPEN TO — <span className="text-[#f2f0ea]">CONSULTING</span> /{' '}
            <span className="text-[#f2f0ea]">KEYNOTES</span> /{' '}
            <span className="text-[#f2f0ea]">ADVISORY</span>
          </span>
        </motion.div>
      </div>

      {/* bottom bar: stats + scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="relative z-10 hairline-t"
      >
        <div className="px-6 sm:px-12 lg:px-16 py-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            {STATS.map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-bold text-[#f2f0ea]">{s.value}</span>
                <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-[#8a8a93]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-mono text-[10px] tracking-[0.3em] text-[#8a8a93] hover:text-[#ccff00] transition-colors"
            data-cursor="↓"
          >
            SCROLL ↓
          </button>
        </div>
      </motion.div>
    </section>
  )
}
