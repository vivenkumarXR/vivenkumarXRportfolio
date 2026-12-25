import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../constants'
import { useLanguage } from '../hooks/useLanguage'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, setLang } = useLanguage()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (id: string) => {
    setMenuOpen(false)
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#050505]/90 backdrop-blur-md hairline-b' : 'bg-transparent'
      }`}
    >
      <div className="px-6 sm:px-12 lg:px-16 flex items-center justify-between py-4">
        {/* brand logo */}
        <Link
          to="/"
          className="opacity-90 hover:opacity-100 transition-opacity"
          onClick={() => window.scrollTo(0, 0)}
          aria-label="VivenkumarXR — home"
        >
          <img src="/logo-white.svg" alt="VivenkumarXR" className="h-8 sm:h-9 w-auto" />
        </Link>

        {/* desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className="font-mono text-[10px] tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors uppercase"
                >
                  {link.title}
                </button>
              </li>
            ))}
          </ul>

          {/* language toggle */}
          <div className="flex items-center font-mono text-[10px] tracking-widest">
            {(['en', 'de'] as const).map((l, i) => (
              <span key={l} className="flex items-center">
                {i > 0 && <span className="text-[#8a8a93] mx-1.5">/</span>}
                <button
                  onClick={() => setLang(l)}
                  className={`transition-colors ${
                    lang === l ? 'text-[#ccff00]' : 'text-[#8a8a93] hover:text-[#f2f0ea]'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* mobile menu button */}
        <button
          className="md:hidden text-[#f2f0ea] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#050505]/95 backdrop-blur-md hairline-t">
          <ul className="flex flex-col">
            {navLinks.map((link, i) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className="w-full text-left px-6 py-4 hairline-b font-mono text-xs tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors uppercase"
                >
                  <span className="text-[#ccff00] mr-3">{String(i + 1).padStart(2, '0')}</span>
                  {link.title}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex gap-4 px-6 py-4 font-mono text-xs tracking-widest">
            {(['en', 'de'] as const).map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setMenuOpen(false) }}
                className={lang === l ? 'text-[#ccff00]' : 'text-[#8a8a93]'}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
