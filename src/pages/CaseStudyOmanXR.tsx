import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Globe, Users, TrendingUp, Award } from 'lucide-react'

export default function CaseStudyOmanXR() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f2f0ea]">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/" className="flex items-center gap-2 text-[#8a8a93] hover:text-[#f2f0ea] text-sm mb-10 transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>

          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {['Enterprise XR', 'Training', 'Tech Mahindra', 'Oman', 'Unity'].map((t) => (
                <span key={t} className="px-3 py-1 bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-full text-[#ccff00] text-xs">{t}</span>
              ))}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">Oman XR Trainer Program</h1>
            <p className="text-[#8a8a93] text-lg leading-8">
              Enterprise XR training deployment at scale — immersive simulation-based learning for telecom operations, delivered across multiple sites in Oman.
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { icon: Globe, label: 'Market', value: 'Oman / MENA' },
              { icon: Users, label: 'Trainees', value: 'Enterprise-scale' },
              { icon: TrendingUp, label: 'Retention', value: 'Simulation-first' },
              { icon: Award, label: 'Client', value: 'Tech Mahindra' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-xl p-4 text-center">
                <Icon size={20} className="text-[#ccff00] mx-auto mb-2" />
                <div className="text-[#f2f0ea] font-bold text-sm">{value}</div>
                <div className="text-[#8a8a93] text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">The Challenge</h2>
            <p className="text-[#8a8a93] leading-8">
              A major telecom operator in Oman needed to upskill field operations teams on new network infrastructure. Traditional classroom training had low retention for procedural tasks. On-site practice was expensive and risky — incorrect procedures on live equipment caused costly outages. The client needed a training modality that was safe, repeatable, measurable, and deployable across multiple geographically dispersed sites.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">Solution Architecture</h2>
            <p className="text-[#8a8a93] leading-8 mb-4">
              Led the XR solution design end-to-end as XR Solution Architect at Tech Mahindra:
            </p>
            <ul className="space-y-3 mb-4">
              {[
                'Unity-based VR simulation of real telecom equipment — photorealistic, procedurally accurate',
                'Step-by-step guided training with spatial audio and haptic feedback cues',
                'AI-driven assessment: tracking trainee hand positions, sequence accuracy, and time-on-task',
                'Cloud-sync progress tracking per trainee via custom LMS integration',
                'Offline-capable deployment: works on standalone Quest headsets without internet',
                'Multi-language UI: English + Arabic for Oman market',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#ccff00] flex-shrink-0" />
                  <span className="text-[#8a8a93] leading-7">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">Outcome</h2>
            <ul className="space-y-3">
              {[
                'Deployed across multiple sites in Oman — training sessions running without on-site XR experts',
                'Measurable reduction in training time vs. classroom equivalent for procedural tasks',
                'Zero risk of equipment damage during training — full simulation fidelity',
                'Reusable architecture extended for YOUWECAN AR customer interaction program',
                'Positioned Tech Mahindra\'s XR practice as a credible enterprise training vendor in MENA',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#ccff00] flex-shrink-0" />
                  <span className="text-[#8a8a93] leading-7">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-2xl p-5 mb-8">
            <p className="text-[#8a8a93] italic text-sm leading-7">
              "Led enterprise XR solution design and delivery for global clients. Drove the Oman XR trainer program and customer interaction initiatives." — Tech Mahindra experience record
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex px-6 py-3 border border-[#ccff00]/40 text-[#8a8a93] font-semibold rounded-full hover:text-[#f2f0ea] hover:border-[#ccff00] transition-all"
          >
            ← Back to Portfolio
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
