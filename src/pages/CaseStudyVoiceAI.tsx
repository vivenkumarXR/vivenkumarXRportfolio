import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Zap, Clock, Cpu, Volume2 } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'

export default function CaseStudyVoiceAI() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f2f0ea]">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/" className="flex items-center gap-2 text-[#8a8a93] hover:text-[#f2f0ea] text-sm mb-10 transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {['Voice AI', 'Real-time', 'LLM', 'Python'].map((t) => (
                <span key={t} className="px-3 py-1 bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-full text-[#ccff00] text-xs">{t}</span>
              ))}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">Real-Time Interruptible Voice AI Agent</h1>
            <p className="text-[#8a8a93] text-lg leading-8">
              A voice AI agent you can interrupt mid-sentence — true real-time conversational AI with sub-200ms latency, built for natural human interaction patterns.
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { icon: Clock, label: 'Latency', value: '<200ms' },
              { icon: Volume2, label: 'Interruption', value: 'True real-time' },
              { icon: Cpu, label: 'Runtime', value: 'Edge + Cloud' },
              { icon: Zap, label: 'Model', value: 'Local LLM' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-xl p-4 text-center">
                <Icon size={20} className="text-[#ccff00] mx-auto mb-2" />
                <div className="text-[#f2f0ea] font-bold text-sm">{value}</div>
                <div className="text-[#8a8a93] text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Problem */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">The Problem</h2>
            <p className="text-[#8a8a93] leading-8">
              Existing voice AI systems treat conversation as a rigid turn-based protocol: you speak, it processes, it responds. You can't interrupt. This is fundamentally unlike human conversation, where interruption is a social signal — it communicates urgency, agreement, or correction. Every voice AI demo breaks down when someone tries to naturally interject mid-sentence.
            </p>
          </section>

          {/* Solution */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">Architecture</h2>
            <div className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-2xl p-6 mb-4">
              <pre className="text-[#8a8a93] text-sm leading-6 overflow-x-auto whitespace-pre-wrap">
{`Mic Input (streaming)
  → VAD (Voice Activity Detection) [real-time]
  → STT (Whisper / local) [parallel stream]
  → Interruption detector (energy + pause model)
     ↓ if interrupt signal
  → Kill current TTS stream
  → Inject user utterance into LLM context
  → Resume generation from new state
  → TTS (streaming output)
  → Speaker output [chunked, cancellable]`}
              </pre>
            </div>
            <p className="text-[#8a8a93] leading-8">
              The key insight: TTS output is streamed in 50ms audio chunks. An interruption signal (detected via energy threshold + VAD) immediately halts the chunk queue, snapshots the partial LLM generation, and injects the new user input as a context update. The model doesn't restart — it continues from the interrupted state with the new context appended.
            </p>
          </section>

          {/* Outcome */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">Outcome</h2>
            <ul className="space-y-3">
              {[
                'Sub-200ms interrupt response — faster than human perception threshold for conversation break',
                'Fully local-capable: runs on Jetson Orin Nano at 4 tokens/sec with Whisper.cpp + llama.cpp',
                'Designed as a building block for XR voice interfaces where controller-free interaction is critical',
                'Open-sourced — 40+ GitHub stars, featured in edge AI community discussions',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#e4ff9e] flex-shrink-0" />
                  <span className="text-[#8a8a93] leading-7">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <div className="flex gap-4">
            <a
              href="https://github.com/vivenkumarXR/Real-Time-Interruptible-Voice-AI-Agent"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-[#ccff00] text-[#050505] font-semibold rounded-full hover:bg-[#b8e600] transition-all"
            >
              <GithubIcon size={16} /> View on GitHub
            </a>
            <Link
              to="/"
              className="px-6 py-3 border border-[#ccff00]/40 text-[#8a8a93] font-semibold rounded-full hover:text-[#f2f0ea] hover:border-[#ccff00] transition-all"
            >
              ← All Projects
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
