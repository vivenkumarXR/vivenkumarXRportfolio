import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { featuredProjects, labProjects, type ProjectLink } from '../../constants'
import SectionHeading from '../SectionHeading'

/** Case studies are pages of this app; everything else is a normal link. */
function WorkLink({ link }: { link: ProjectLink }) {
  const className = `tap font-mono text-xs lg:text-[11px] tracking-[0.2em] transition-colors whitespace-nowrap ${
    link.accent ? 'text-[#ccff00] hover:text-[#f2f0ea]' : 'text-[#8a8a93] hover:text-[#ccff00]'
  }`
  if (link.href.startsWith('/case-study/')) {
    return (
      <Link to={link.href} className={className} data-cursor={link.cursor}>
        {link.label}
      </Link>
    )
  }
  const external = link.href.startsWith('http')
  return (
    <a
      href={link.href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={className}
      data-cursor={link.cursor}
    >
      {link.label}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 sm:px-12 lg:px-16 py-24 lg:py-32">
      <SectionHeading index="01" kicker="Selected work" title="Projects" />

      <div className="flex flex-col hairline-t">
        {featuredProjects.map((project, i) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="group grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 py-8 lg:py-10 hairline-b hover:bg-[#0c0c0e] transition-colors md:px-4 md:-mx-4"
          >
            {/* index */}
            <div className="hidden md:block md:col-span-1">
              <span className="font-mono text-xs text-[#8a8a93] group-hover:text-[#ccff00] transition-colors">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>

            {/* picture */}
            <div className="md:col-span-5 self-start border border-[rgba(242,240,234,0.12)] bg-[#0c0c0e] overflow-hidden">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={project.imageSize[0]}
                height={project.imageSize[1]}
                loading="lazy"
                decoding="async"
                className="w-full aspect-video object-cover [@media(hover:hover)]:grayscale-[0.55] [@media(hover:hover)]:brightness-[0.8] [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-hover:brightness-100 transition-[filter] duration-500"
              />
            </div>

            {/* name, description, links */}
            <div className="md:col-span-6 flex flex-col">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#f2f0ea] group-hover:text-[#ccff00] transition-colors leading-tight">
                {project.name}
              </h3>
              <p className="mt-3 text-base md:text-sm lg:text-base text-[#8a8a93] leading-relaxed max-w-lg">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="font-mono text-xs lg:text-[10px] tracking-[0.2em] text-[#8a8a93]">
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>
              <div className="mt-4 md:mt-auto md:pt-6 flex flex-wrap gap-x-6 gap-y-1 md:gap-y-2">
                {project.links.map((link) => (
                  <WorkLink key={link.label} link={link} />
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* lab: smaller builds */}
      <p className="mt-16 mb-6 font-mono text-xs lg:text-[10px] tracking-[0.3em] text-[#ccff00]">
        LAB — SMALLER BUILDS
      </p>
      <div className="flex flex-col hairline-t">
        {labProjects.map((project) => (
          <div
            key={project.name}
            className="group grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-1 py-4 hairline-b hover:bg-[#0c0c0e] transition-colors md:px-4 md:-mx-4 md:items-baseline"
          >
            <h3 className="md:col-span-4 text-lg md:text-base font-bold text-[#f2f0ea] group-hover:text-[#ccff00] transition-colors">
              {project.name}
            </h3>
            <p className="md:col-span-5 text-sm text-[#8a8a93] leading-relaxed">{project.description}</p>
            <div className="md:col-span-3 flex flex-wrap md:justify-end gap-x-6">
              {project.links.map((link) => (
                <WorkLink key={link.label} link={link} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
