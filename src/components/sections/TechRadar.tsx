import { motion } from 'framer-motion'
import { techRadarData } from '../../constants'
import SpiderChart from '../SpiderChart'
import SectionHeading from '../SectionHeading'

const RING_LABELS = ['LEARNING', 'PROFICIENT', 'ADVANCED', 'EXPERT']
const RING_COLORS = ['#3a3a40', '#8a8a93', '#e4ff9e', '#ccff00']

export default function TechRadar() {
  const categories = techRadarData.categories
  const items = techRadarData.items

  return (
    <section id="arsenal" className="px-6 sm:px-12 lg:px-16 py-24 lg:py-32">
      <SectionHeading index="06" kicker="The toolkit" title="Arsenal" />

      {/* ring legend */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
        {RING_LABELS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: RING_COLORS[i] }} />
            <span className="font-mono text-xs lg:text-[10px] tracking-[0.2em] text-[#8a8a93]">{label}</span>
          </div>
        ))}
      </div>

      {/* category columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-px bg-[rgba(242,240,234,0.09)] border border-[rgba(242,240,234,0.09)]">
        {categories.map((cat, ci) => {
          const catItems = items.filter((it) => it.category === cat)
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: ci * 0.06 }}
              className="bg-[#050505] p-5 hover:bg-[#0c0c0e] transition-colors"
            >
              <h3 className="font-mono text-xs lg:text-[11px] tracking-[0.2em] text-[#ccff00] mb-5">
                {cat.toUpperCase()}
              </h3>
              <div className="space-y-2.5">
                {catItems.map((item) => (
                  <div key={item.name} className="flex items-center gap-2.5">
                    <div className="flex gap-1 flex-shrink-0">
                      {[1, 2, 3, 4].map((r) => (
                        <div
                          key={r}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            background: r <= item.ring ? RING_COLORS[item.ring - 1] : 'transparent',
                            border: `1px solid ${r <= item.ring ? RING_COLORS[item.ring - 1] : 'rgba(242,240,234,0.15)'}`,
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-[#8a8a93] text-xs leading-4">{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* skill radar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-12 flex flex-col items-center"
      >
        <div className="w-full max-w-xl mx-auto h-[360px] sm:h-[440px]">
          <SpiderChart />
        </div>
        <p className="font-mono text-xs lg:text-[10px] tracking-[0.25em] text-[#8a8a93] text-center -mt-2">
          PROFICIENCY MAPPED ACROSS THE DOMAINS I BUILD IN
        </p>
      </motion.div>
    </section>
  )
}
