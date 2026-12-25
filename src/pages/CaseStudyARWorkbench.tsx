import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Wifi, Eye, Database, Layers } from 'lucide-react'
import { GithubIcon } from '../components/SocialIcons'

export default function CaseStudyARWorkbench() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#f2f0ea]">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/" className="flex items-center gap-2 text-[#8a8a93] hover:text-[#f2f0ea] text-sm mb-10 transition-colors">
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>

          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {['Vuforia', 'IoT', 'Firebase', 'Unity', 'AR'].map((t) => (
                <span key={t} className="px-3 py-1 bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-full text-[#ccff00] text-xs">{t}</span>
              ))}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">AR Workbench</h1>
            <p className="text-[#8a8a93] text-lg leading-8">
              IoT sensor data made visible — physical hardware augmented with real-time AR overlays, bridging the gap between sensor readings and human-interpretable context.
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { icon: Wifi, label: 'Connectivity', value: 'MQTT + Firebase' },
              { icon: Eye, label: 'AR Platform', value: 'Vuforia' },
              { icon: Database, label: 'Data', value: 'Real-time' },
              { icon: Layers, label: 'Overlay', value: 'Context-aware' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-xl p-4 text-center">
                <Icon size={20} className="text-[#ccff00] mx-auto mb-2" />
                <div className="text-[#f2f0ea] font-bold text-sm">{value}</div>
                <div className="text-[#8a8a93] text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">The Problem</h2>
            <p className="text-[#8a8a93] leading-8">
              Industrial workbenches generate continuous sensor data — temperature, vibration, power draw, pressure. This data lives in dashboards that operators have to context-switch to. The physical object being worked on and its data exist in completely separate mental spaces. Technicians miss early warning signals because they're focused on the work, not the screen.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">Architecture</h2>
            <div className="bg-[#0c0c0e] border border-[#ccff00]/20 rounded-2xl p-6 mb-4">
              <pre className="text-[#8a8a93] text-sm leading-6 overflow-x-auto whitespace-pre-wrap">
{`Physical Sensors (temp/vibration/current)
  → MQTT broker (Mosquitto, local network)
  → Firebase Realtime Database (cloud sync)
     ↓
Unity AR application (Vuforia image targets)
  → Reads Firebase stream in real-time
  → Renders AR overlay anchored to workbench
  → Color-coded alerts: green/yellow/red bands
  → Tap-to-drill: sensor history graph popup
  → Spatial audio alert on threshold breach`}
              </pre>
            </div>
            <p className="text-[#8a8a93] leading-8">
              The AR overlay is anchored to physical Vuforia image targets on the workbench surface. When a sensor exceeds its threshold, the overlay pulses and color-shifts — no context-switching required. The operator sees the warning in the same spatial frame as the physical work.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 text-[#ccff00]">Outcome</h2>
            <ul className="space-y-3">
              {[
                'Zero context-switching for operators — sensor data in the same visual field as physical work',
                'Sub-500ms sensor-to-overlay latency over local MQTT',
                'Demonstrated at IEEE Tech Conclave as a case study in AR for Industrial IoT',
                'Architecture extended for the Oman XR Trainer program at Tech Mahindra',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#ccff00] flex-shrink-0" />
                  <span className="text-[#8a8a93] leading-7">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex gap-4">
            <a
              href="https://github.com/vivenkumarXR/ARWorkbench"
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
