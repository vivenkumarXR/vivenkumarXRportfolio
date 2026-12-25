import { motion } from 'framer-motion'
import { experiences } from '../../constants'
import SectionHeading from '../SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="px-6 sm:px-12 lg:px-16 py-24 lg:py-32">
      <SectionHeading index="02" kicker="Track record" title="Experience" />

      <div className="flex flex-col">
        {experiences.map((exp, i) => (
          <motion.div
            key={`${exp.company_name}-${exp.date}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 hairline-b hover:bg-[#0c0c0e] transition-colors md:px-4 md:-mx-4"
          >
            {/* date */}
            <div className="md:col-span-3">
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.15em] text-[#8a8a93]">
                {exp.date.toUpperCase()}
              </span>
            </div>

            {/* role */}
            <div className="md:col-span-4">
              <h3 className="text-xl sm:text-2xl font-bold text-[#f2f0ea] group-hover:text-[#ccff00] transition-colors leading-tight">
                {exp.title}
              </h3>
              <p className="mt-1 font-mono text-xs tracking-[0.15em] text-[#8a8a93]">
                {exp.company_name.toUpperCase()}
              </p>
            </div>

            {/* points */}
            <div className="md:col-span-5">
              <ul className="space-y-2">
                {exp.points.map((point, pi) => (
                  <li key={pi} className="flex gap-3 text-sm text-[#8a8a93] leading-relaxed">
                    <span className="text-[#ccff00] mt-0.5 shrink-0">—</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
