import { motion } from 'framer-motion'
import { techRadarData } from '../constants'

// Average proficiency (ring 1–4) per category, normalised to 0–1
function categoryValues() {
  return techRadarData.categories.map((cat) => {
    const items = techRadarData.items.filter((i) => i.category === cat)
    const avg = items.reduce((s, i) => s + i.ring, 0) / items.length
    return { cat, value: avg / 4 }
  })
}

export default function SpiderChart() {
  const data = categoryValues()
  const n = data.length
  const cx = 200
  const cy = 200
  const R = 140
  const levels = 4

  // angle for axis i — start at top, go clockwise
  const angleOf = (i: number) => (i / n) * Math.PI * 2 - Math.PI / 2
  const point = (i: number, r: number) => ({
    x: cx + r * Math.cos(angleOf(i)),
    y: cy + r * Math.sin(angleOf(i)),
  })

  // grid rings (pentagon outlines)
  const ring = (lvl: number) =>
    data.map((_, i) => {
      const p = point(i, (R * lvl) / levels)
      return `${p.x},${p.y}`
    }).join(' ')

  // data polygon
  const dataPoly = data.map((d, i) => {
    const p = point(i, R * Math.max(0.12, d.value))
    return `${p.x},${p.y}`
  }).join(' ')

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="-70 -36 540 500" className="w-full h-full max-w-[520px]" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="spiderFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ccff00" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e4ff9e" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="spiderStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ccff00" />
            <stop offset="100%" stopColor="#e4ff9e" />
          </linearGradient>
        </defs>

        {/* grid rings */}
        {Array.from({ length: levels }).map((_, l) => (
          <polygon
            key={l}
            points={ring(l + 1)}
            fill="none"
            stroke="#f2f0ea"
            strokeWidth="0.6"
            opacity={0.1 + l * 0.04}
          />
        ))}

        {/* axes */}
        {data.map((_, i) => {
          const p = point(i, R)
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#f2f0ea" strokeWidth="0.6" opacity="0.12" />
        })}

        {/* data polygon */}
        <motion.polygon
          points={dataPoly}
          fill="url(#spiderFill)"
          stroke="url(#spiderStroke)"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {/* vertex dots */}
        {data.map((d, i) => {
          const p = point(i, R * Math.max(0.12, d.value))
          return <circle key={i} cx={p.x} cy={p.y} r="4" fill="#ccff00" stroke="#050505" strokeWidth="1.5" />
        })}

        {/* category labels */}
        {data.map((d, i) => {
          const a = angleOf(i)
          const lp = point(i, R + 26)
          const cos = Math.cos(a)
          const anchor = cos > 0.2 ? 'start' : cos < -0.2 ? 'end' : 'middle'
          return (
            <text
              key={d.cat}
              x={lp.x}
              y={lp.y}
              textAnchor={anchor}
              dominantBaseline="middle"
              fill="#8a8a93"
              fontSize="12"
              fontWeight="500"
              fontFamily="'JetBrains Mono', monospace"
            >
              {d.cat}
            </text>
          )
        })}

        {/* center label */}
        <text x={cx} y={cy + 4} textAnchor="middle" fill="#ccff00" fontSize="10" fontWeight="700" opacity="0.45" fontFamily="'JetBrains Mono', monospace">
          SKILL RADAR
        </text>
      </svg>
    </div>
  )
}
