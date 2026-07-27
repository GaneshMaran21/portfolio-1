import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const NAV_OFFSET = 72

const Navbar = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  const scrollToSection = (id) => {
    setMenuOpen(false)

    // Wait until body scroll unlock + menu close so mobile browsers actually scroll
    window.setTimeout(() => {
      const element = document.getElementById(id)
      if (!element) return
      const top = element.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }, 120)
  }

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-[70] transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-white/5 bg-noir-bg/95 py-3 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="relative z-[71] mx-auto flex max-w-6xl items-center justify-between px-6">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group shrink-0 text-left transition"
          aria-label="Ganesh Kumaran — Home"
        >
          <span
            className="block font-script text-[2.15rem] leading-none text-[#bae6fd] transition group-hover:text-ice sm:text-[2.45rem]"
            style={{ fontFamily: '"Alex Brush", cursive' }}
          >
            Ganesh Kumaran
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`relative px-3 py-2 font-sans text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                activeSection === item.id
                  ? 'text-ice'
                  : 'text-noir-cream/70 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute bottom-0 left-3 right-3 h-px bg-gradient-to-r from-ice via-ice-bright to-steel"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="relative z-[72] flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-noir-cream transition hover:border-[#38bdf8]/40 hover:text-ice md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="relative z-[71] overflow-hidden border-t border-white/5 bg-noir-bg md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`min-h-[44px] rounded-xl px-4 py-3 text-left font-sans text-sm font-medium transition active:bg-[#38bdf8]/15 ${
                    activeSection === item.id
                      ? 'bg-[#38bdf8]/10 text-ice'
                      : 'text-noir-cream/90 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
