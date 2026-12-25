import { useState, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { LanguageContext, type Lang } from './hooks/useLanguage'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Marquee from './components/Marquee'
import RouteEffects from './components/RouteEffects'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import StepInside from './components/sections/StepInside'
import TheDigest from './components/sections/TheDigest'
import Voice from './components/sections/Voice'
import TechRadar from './components/sections/TechRadar'
import Contact from './components/sections/Contact'

const CaseStudyVoiceAI = lazy(() => import('./pages/CaseStudyVoiceAI'))
const CaseStudyARWorkbench = lazy(() => import('./pages/CaseStudyARWorkbench'))

function HomePage() {
  return (
    <div className="relative z-10">
      <Hero />
      <Marquee />
      <Projects />
      <Experience />
      <About />
      <StepInside />
      <TheDigest />
      <Voice />
      <TechRadar />
      <Contact />
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en')

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      <BrowserRouter>
        <div className="relative min-h-screen bg-[#050505]">
          <div className="noise-overlay" aria-hidden />
          <Cursor />
          <Navbar />
          <main>
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center">
                  <span className="font-mono text-xs tracking-[0.3em] text-[#8a8a93]">LOADING…</span>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/case-study/voice-ai-agent" element={<CaseStudyVoiceAI />} />
                <Route path="/case-study/ar-workbench" element={<CaseStudyARWorkbench />} />
                <Route
                  path="*"
                  element={
                    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
                      <div className="text-7xl font-bold text-outline">404</div>
                      <p className="font-mono text-xs tracking-[0.25em] text-[#8a8a93] text-center">
                        THIS DIMENSION DOESN'T EXIST IN THE XR STACK.
                      </p>
                      <a
                        href="/"
                        className="px-6 py-3 border border-[#ccff00] text-[#ccff00] font-mono text-xs tracking-[0.2em] hover:bg-[#ccff00] hover:text-[#050505] transition-colors"
                      >
                        BACK TO REALITY →
                      </a>
                    </div>
                  }
                />
              </Routes>
              <RouteEffects />
            </Suspense>
          </main>
        </div>
      </BrowserRouter>
    </LanguageContext.Provider>
  )
}
