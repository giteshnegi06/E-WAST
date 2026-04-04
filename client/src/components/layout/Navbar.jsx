import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/sports', label: 'Sports Fest' },
  { to: '/blood-donor', label: 'Blood Donor' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'navbar-glass' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 bg-accent-gradient rounded-lg opacity-80 group-hover:opacity-100 transition-opacity duration-200" />
              <Zap size={16} className="relative z-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-display font-800 text-base text-text-primary tracking-tight"
                style={{ fontFamily: 'Outfit', fontWeight: 800, letterSpacing: '-0.03em' }}
              >
                DJ Nation
              </span>
              <span
                className="text-xs text-text-tertiary"
                style={{ fontFamily: 'DM Sans', fontWeight: 400, letterSpacing: '0.05em', fontSize: '0.6rem' }}
              >
                DAWN OF JUSTICE
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `nav-link px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
                      isActive
                        ? 'text-text-primary bg-white/[0.04]'
                        : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.03]'
                    }`
                  }
                  style={{ fontFamily: 'DM Sans', fontWeight: 500 }}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/blood-donor" className="btn-blood text-sm px-4 py-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Donate Blood
            </Link>
            <Link to="/sports" className="btn-primary text-sm px-4 py-2">
              Register Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-border-soft text-text-secondary hover:text-text-primary hover:bg-white/[0.04] transition-all"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mobile-nav md:hidden"
            style={{ zIndex: 49 }}
          >
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="flex flex-col items-center gap-2 w-full px-8"
            >
              {navLinks.map(({ to, label }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 + 0.1 }}
                  className="w-full"
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block w-full text-center py-4 text-xl font-display font-600 tracking-tight border-b border-white/[0.04] transition-colors ${
                        isActive ? 'text-text-primary' : 'text-text-secondary'
                      }`
                    }
                    style={{ fontFamily: 'Outfit', fontWeight: 600, letterSpacing: '-0.02em' }}
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.06 + 0.1 }}
                className="flex flex-col gap-3 w-full pt-6"
              >
                <Link
                  to="/blood-donor"
                  onClick={() => setIsOpen(false)}
                  className="btn-blood w-full text-center py-3.5"
                >
                  🩸 Donate Blood
                </Link>
                <Link
                  to="/sports"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full text-center py-3.5"
                >
                  Register for Sports Fest
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
