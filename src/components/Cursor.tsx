import { useEffect, useRef, useState } from 'react'

/**
 * Trailing cursor ring. Elements can set `data-cursor="LABEL"` to make the
 * ring expand and show a mono label (e.g. DRAG, ENTER VR, COPY).
 * Rendered only on fine pointers (hidden via CSS on touch devices).
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: -100, y: -100 })
  const target = useRef({ x: -100, y: -100 })
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    let raf = 0

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
      const el = (e.target as HTMLElement)?.closest?.('[data-cursor]')
      setLabel(el ? el.getAttribute('data-cursor') : null)
    }

    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18
      pos.current.y += (target.current.y - pos.current.y) * 0.18
      const ring = ringRef.current
      if (ring) {
        ring.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  const big = label !== null
  return (
    <div
      ref={ringRef}
      className="cursor-ring"
      style={{
        width: big ? 72 : 24,
        height: big ? 72 : 24,
        backgroundColor: big ? 'rgba(204,255,0,0.95)' : 'transparent',
      }}
      aria-hidden
    >
      {big && (
        <span className="font-mono text-[9px] font-bold tracking-widest text-[#050505] select-none">
          {label}
        </span>
      )}
    </div>
  )
}
