import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const MotionLink = motion.create(Link)

export default function Navbar() {
  const [hidden, setHidden]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY      = useRef(0)
  const hideTimer  = useRef(null)   // 8-second delay before hiding

  const links = [
    { key: '',         label: 'Home' },
    { key: 'services', label: 'Services' },
    { key: 'contact',  label: 'Contact' },
  ]

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)

      if (y <= 80) {
        // Near top — always show, cancel any pending hide
        clearTimeout(hideTimer.current)
        setHidden(false)
      } else if (y > lastY.current) {
        // Scrolling DOWN — start 8-second timer before hiding
        clearTimeout(hideTimer.current)
        hideTimer.current = setTimeout(() => setHidden(true), 8000)
      } else {
        // Scrolling UP — show immediately, cancel pending hide
        clearTimeout(hideTimer.current)
        setHidden(false)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(hideTimer.current)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'unset'
  }, [menuOpen])

  return (
    <>
      {/* Nav wrapper — always visible on load, hides on scroll-down */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}>
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{
            padding: '0 clamp(1rem, 5vw, 2rem)',
            background: scrolled ? 'rgba(0,0,0,0.65)' : 'transparent',
            backdropFilter: scrolled ? 'blur(20px)' : 'none',
            borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
            transition: 'background 0.4s ease, backdrop-filter 0.4s ease',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            height: '64px',
          }}>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="mobile-menu-btn"
              style={{
                display: 'none', background: 'none', border: 'none',
                color: '#fff', padding: '0.5rem', fontSize: '1.3rem', cursor: 'pointer',
              }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>

            {/* Desktop nav links */}
            <div style={{ display: 'none', gap: '2.5rem', alignItems: 'center' }} className="nav-desktop">
              {links.map((l, i) => (
                <motion.div
                  key={l.key}
                  initial={{ opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                >
                  <Link
                    to={`/${l.key}`}
                    style={{
                      fontSize: '0.9rem', color: '#fff', fontWeight: 500,
                      textDecoration: 'none', letterSpacing: '0.02em',
                      transition: 'opacity 0.2s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Logo — right on desktop, centre on mobile */}
            <MotionLink
              to="/"
              className="logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              style={{
                display: 'flex', alignItems: 'center',
                textDecoration: 'none', marginLeft: 'auto',
                marginTop: '8px',   /* ~0.5cm nudge down */
              }}
            >
              <img
                src="/dc-logo.png"
                alt="Digital Craft Innovations"
                style={{ height: '72px', width: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
                onError={e => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.nextSibling.style.display = 'flex'
                }}
              />
              <span style={{
                display: 'none', alignItems: 'center',
                fontSize: '1rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em',
              }}>
                DIGITAL<span style={{ fontWeight: 600, marginLeft: '0.4rem' }}>CRAFT</span>
              </span>
            </MotionLink>

          </div>
        </motion.nav>
      </div>

      {/* Mobile slide-in menu */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: menuOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          position: 'fixed', top: '64px', left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(20px)',
          zIndex: 99, padding: '2rem', overflowY: 'auto',
        }}
        className="mobile-menu"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {links.map((l) => (
            <Link
              key={l.key}
              to={`/${l.key}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: '1.5rem', color: '#fff', fontWeight: 600,
                padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.12)',
                textDecoration: 'none', display: 'block', transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </motion.div>

      <style>{`
        @media (min-width: 768px) {
          .nav-desktop { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
          .mobile-menu { display: none !important; }
        }
        @media (max-width: 767px) {
          .mobile-menu-btn { display: flex !important; align-items: center; }
          .logo {
            position: absolute !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            margin-left: 0 !important;
          }
        }
      `}</style>
    </>
  )
}
