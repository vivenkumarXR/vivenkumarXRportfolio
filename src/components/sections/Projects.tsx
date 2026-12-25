import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { projects } from '../../constants'
import SectionHeading from '../SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="px-6 sm:px-12 lg:px-16 py-24 lg:py-32">
      <SectionHeading index="03" kicker="Selected work" title="Projects" />

      <div className="flex flex-col hairline-t">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
            className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 hairline-b hover:bg-[#0c0c0e] transition-colors md:px-4 md:-mx-4"
          >
            {/* index */}
            <div className="md:col-span-1">
              <span className="font-mono text-xs text-[#8a8a93] group-hover:text-[#ccff00] transition-colors">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>

            {/* name + description */}
            <div className="md:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#f2f0ea] group-hover:text-[#ccff00] transition-colors leading-tight">
                {project.name}
              </h3>
              <p className="mt-3 text-sm text-[#8a8a93] leading-relaxed max-w-lg">
                {project.description}
              </p>
            </div>

            {/* tags */}
            <div className="md:col-span-3">
              <div className="flex md:flex-col flex-wrap gap-x-4 gap-y-1.5 md:pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag.name}
                    className="font-mono text-[10px] tracking-[0.2em] text-[#8a8a93]"
                  >
                    {tag.name.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>

            {/* links */}
            <div className="md:col-span-2 flex md:flex-col md:items-end gap-x-5 gap-y-2 md:pt-1">
              {'source_code_link' in project && project.source_code_link && (
                <a
                  href={project.source_code_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] tracking-[0.2em] text-[#8a8a93] hover:text-[#ccff00] transition-colors whitespace-nowrap"
                  data-cursor="CODE"
                >
                  GITHUB ↗
                </a>
              )}
              {'demo_link' in project && project.demo_link && (
                <a
                  href={project.demo_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] tracking-[0.2em] text-[#ccff00] hover:text-[#f2f0ea] transition-colors whitespace-nowrap"
                  data-cursor="PLAY"
                >
                  WATCH DEMO ↗
                </a>
              )}
              {'case_study_link' in project && project.case_study_link && (
                <Link
                  to={project.case_study_link}
                  className="font-mono text-[11px] tracking-[0.2em] text-[#ccff00] hover:text-[#f2f0ea] transition-colors whitespace-nowrap"
                  data-cursor="READ"
                >
                  CASE STUDY →
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
