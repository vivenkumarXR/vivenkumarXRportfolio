import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, type LucideIcon } from 'lucide-react'
import { GithubIcon } from './SocialIcons'

export function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">{title}</h2>
      <div className="text-[#8a8a93] leading-8 space-y-4">{children}</div>
    </section>
  )
}

/** The steps from input to output, in order. */
export function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-2xl p-6 font-mono text-sm leading-7">
      {steps.map((step, i) => (
        <li key={step} className={i === 0 ? '' : 'flex gap-2 pl-4'}>
          {i > 0 && <span aria-hidden>→</span>}
          <span>{step}</span>
        </li>
      ))}
    </ol>
  )
}

export default function CaseStudy({
  tags,
  title,
  intro,
  facts,
  github,
  demo,
  children,
}: {
  tags: string[]
  title: string
  intro: string
  facts: { icon: LucideIcon; label: string; value: string }[]
  github: string
  demo?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f2f0ea]">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link
            to="/#projects"
            className="tap inline-flex items-center gap-2 text-[#8a8a93] hover:text-[#f2f0ea] text-sm mb-10 transition-colors"
          >
            <ArrowLeft size={16} /> Back to projects
          </Link>

          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-full text-[#ccff00] text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">{title}</h1>
            <p className="text-[#8a8a93] text-lg leading-8">{intro}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-xl p-4 text-center">
                <Icon size={20} className="text-[#ccff00] mx-auto mb-2" />
                <div className="text-[#f2f0ea] font-bold text-sm">{value}</div>
                <div className="text-[#8a8a93] text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {children}

          <div className="flex flex-wrap gap-4">
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#ccff00] text-[#050505] font-semibold rounded-full hover:bg-[#b8e600] transition-all"
              >
                Watch the demo
              </a>
            )}
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-full transition-all ${
                demo
                  ? 'border border-[#ccff00]/40 text-[#f2f0ea] hover:border-[#ccff00]'
                  : 'bg-[#ccff00] text-[#050505] hover:bg-[#b8e600]'
              }`}
            >
              <GithubIcon size={16} /> View on GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
