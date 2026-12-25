import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import SceneBoundary from '../canvas/SceneBoundary'
import SectionHeading from '../SectionHeading'
import { useDigest } from '../../hooks/useDigest'

type Scene = typeof import('../canvas/scene')

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

function Message({ children }: { children: ReactNode }) {
  return (
    <div className="h-full flex items-center justify-center px-6 text-center font-mono text-xs tracking-[0.3em] leading-relaxed text-[#8a8a93]">
      {children}
    </div>
  )
}

export default function StepInside() {
  const holder = useRef<HTMLDivElement>(null)
  const [scene, setScene] = useState<Scene | null>(null)
  const [state, setState] = useState<'standby' | 'loading' | 'ready' | 'failed'>('standby')
  const digest = useDigest()
  const [vrOk, setVrOk] = useState(false)
  const [arOk, setArOk] = useState(false)

  // load the 3D scene only when scrolled near
  useEffect(() => {
    const el = holder.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect()
          if (!hasWebGL()) {
            setState('failed')
            return
          }
          setState('loading')
          import('../canvas/scene')
            .then((m) => {
              setScene(m)
              setState('ready')
            })
            .catch(() => setState('failed'))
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
  const online = digest.status === 'live'
  const failedMessage = <Message>THIS BROWSER CAN'T DRAW THE 3D SCENE.</Message>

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
        <span className="text-[#f2f0ea]">
          {online
            ? 'Grab the holograms, poke the button, watch the Jetson breathe.'
            : 'Grab the holograms and poke the button.'}
        </span>{' '}
        On a VR headset or AR-capable phone, you can step into it for real.
      </motion.p>

      <div ref={holder} className="relative border border-[rgba(242,240,234,0.12)] bg-[#0c0c0e]">
        {/* mono corner tags */}
        <span className="absolute top-3 left-4 z-10 font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93] pointer-events-none">
          SCENE — SPATIAL DESK v1.0
        </span>
        <span className="absolute top-3 right-4 z-10 font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#ccff00] pointer-events-none">
          {state === 'ready' && '● INTERACTIVE'}
        </span>

        <div className="h-[62vh] min-h-[420px]" data-cursor="GRAB">
          {scene && (
            <SceneBoundary fallback={failedMessage}>
              <scene.SpatialDesk store={scene.xrStore} digest={digest} />
            </SceneBoundary>
          )}
          {state === 'standby' && <Message>SPATIAL SCENE STANDBY</Message>}
          {state === 'loading' && <Message>INITIALIZING SPATIAL SCENE…</Message>}
          {state === 'failed' && failedMessage}
        </div>

        {/* control bar */}
        <div className="hairline-t px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {scene && vrOk && (
              <button
                onClick={() => scene.xrStore.enterVR()}
                className="px-6 py-2.5 bg-[#ccff00] text-[#050505] font-mono text-xs font-bold tracking-[0.2em] hover:bg-[#e4ff66] transition-colors"
                data-cursor="VR"
              >
                ENTER VR →
              </button>
            )}
            {scene && arOk && (
              <button
                onClick={() => scene.xrStore.enterAR()}
                className="px-6 py-2.5 border border-[#ccff00] text-[#ccff00] font-mono text-xs font-bold tracking-[0.2em] hover:bg-[#ccff00] hover:text-[#050505] transition-colors"
                data-cursor="AR"
              >
                ENTER AR →
              </button>
            )}
            {noXR && state !== 'failed' && (
              <p className="font-mono text-xs lg:text-[11px] tracking-[0.15em] text-[#8a8a93] leading-relaxed">
                {'xr' in navigator
                  ? 'NO HEADSET FOUND —'
                  : 'NO WEBXR IN THIS BROWSER (LOOKING AT YOU, SAFARI) —'}{' '}
                <span className="text-[#f2f0ea]">DRAG WITH MOUSE OR FINGER INSTEAD.</span>
              </p>
            )}
          </div>
          <p className="font-mono text-xs lg:text-[10px] tracking-[0.2em] text-[#8a8a93]">
            BUILT WITH THREE.JS + WEBXR
          </p>
        </div>
      </div>
    </section>
  )
}
