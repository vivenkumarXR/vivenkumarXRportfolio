import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { createXRStore } from '@react-three/xr'
import SectionHeading from '../SectionHeading'

const SpatialDesk = lazy(() => import('../canvas/SpatialDesk'))

const xrStore = createXRStore({ emulate: false })

export default function StepInside() {
  const holder = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [vrOk, setVrOk] = useState(false)
  const [arOk, setArOk] = useState(false)

  // mount the 3D scene only when scrolled near
  useEffect(() => {
    const el = holder.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setMounted(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // WebXR capability detection
  useEffect(() => {
    const xr = navigator.xr
    if (!xr) return
    xr.isSessionSupported('immersive-vr').then(setVrOk).catch(() => {})
    xr.isSessionSupported('immersive-ar').then(setArOk).catch(() => {})
  }, [])

  const noXR = !vrOk && !arOk

  return (
    <section id="playground" className="px-6 sm:px-12 lg:px-16 py-24 lg:py-32">
      <SectionHeading index="04" kicker="Interactive — WebXR" title="Step Inside" />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl text-[#8a8a93] text-base sm:text-lg leading-relaxed -mt-6 mb-10"
      >
        This isn't a video of my work — it's a live spatial scene.{' '}
        <span className="text-[#f2f0ea]">Grab the holograms, poke the button, watch the Jetson breathe.</span>{' '}
        On a VR headset or AR-capable phone, you can step into it for real.
      </motion.p>

      <div ref={holder} className="relative border border-[rgba(242,240,234,0.12)] bg-[#0c0c0e]">
        {/* mono corner tags */}
        <span className="absolute top-3 left-4 z-10 font-mono text-[10px] tracking-[0.25em] text-[#8a8a93] pointer-events-none">
          SCENE — SPATIAL DESK v1.0
        </span>
        <span className="absolute top-3 right-4 z-10 font-mono text-[10px] tracking-[0.25em] text-[#ccff00] pointer-events-none">
          ● LIVE
        </span>

        <div className="h-[62vh] min-h-[420px]" data-cursor="GRAB">
          {mounted ? (
            <Suspense
              fallback={
                <div className="h-full flex items-center justify-center font-mono text-xs tracking-[0.3em] text-[#8a8a93]">
                  INITIALIZING SPATIAL SCENE…
                </div>
              }
            >
              <SpatialDesk store={xrStore} />
            </Suspense>
          ) : (
            <div className="h-full flex items-center justify-center font-mono text-xs tracking-[0.3em] text-[#8a8a93]">
              SPATIAL SCENE STANDBY
            </div>
          )}
        </div>

        {/* control bar */}
        <div className="hairline-t px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {vrOk && (
              <button
                onClick={() => xrStore.enterVR()}
                className="px-6 py-2.5 bg-[#ccff00] text-[#050505] font-mono text-xs font-bold tracking-[0.2em] hover:bg-[#e4ff66] transition-colors"
                data-cursor="VR"
              >
                ENTER VR →
              </button>
            )}
            {arOk && (
              <button
                onClick={() => xrStore.enterAR()}
                className="px-6 py-2.5 border border-[#ccff00] text-[#ccff00] font-mono text-xs font-bold tracking-[0.2em] hover:bg-[#ccff00] hover:text-[#050505] transition-colors"
                data-cursor="AR"
              >
                ENTER AR →
              </button>
            )}
            {noXR && (
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.15em] text-[#8a8a93] leading-relaxed">
                NO WEBXR IN THIS BROWSER (LOOKING AT YOU, SAFARI) —{' '}
                <span className="text-[#f2f0ea]">DRAG WITH MOUSE OR FINGER INSTEAD.</span>
              </p>
            )}
          </div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#8a8a93]">
            BUILT WITH THREE.JS + WEBXR
          </p>
        </div>
      </div>
    </section>
  )
}
