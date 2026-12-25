import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../constants'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
          onClick={() => setMenuOpen(false)}
          aria-label="VivenkumarXR — home"
        >
          <img src="/logo-white.svg" alt="VivenkumarXR" className="h-8 sm:h-9 w-auto" />
        </Link>

        {/* desktop nav */}
        <ul className="hidden lg:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={`/#${link.id}`}
                className="font-mono text-[10px] tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors uppercase"
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* mobile menu button */}
        <button
          className="lg:hidden text-[#f2f0ea] p-2.5 -mr-2.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* mobile menu */}
      {menuOpen && (
        <ul className="lg:hidden flex flex-col bg-[#050505]/95 backdrop-blur-md hairline-t">
          {navLinks.map((link, i) => (
            <li key={link.id}>
              <Link
                to={`/#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 hairline-b font-mono text-xs tracking-[0.25em] text-[#8a8a93] hover:text-[#ccff00] transition-colors uppercase"
              >
                <span className="text-[#ccff00] mr-3">{String(i + 1).padStart(2, '0')}</span>
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
