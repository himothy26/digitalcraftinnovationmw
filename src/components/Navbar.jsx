import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const MotionLink = motion.create(Link)

const NAV_LINKS = [
  { label: 'Home',    to: '/'        },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About',   to: '/about'   },
  { label: 'Contact', to: '/contact' },
]

/** Read the current resolved theme from the <html> data-theme attribute */
function getResolvedTheme() {
  return document.documentElement.getAttribute('data-theme') || 'dark'
}

export default function Navbar() {
  const [hidden,   setHidden]   = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark,   setIsDark]   = useState(() => getResolvedTheme() === 'dark')
  const location                = useLocation()
  const footerObsRef            = useRef(null)
  const themeObsRef             = useRef(null)

  // ── 1. Watch <html data-theme> so navbar colours update instantly ──────────
  useEffect(() => {
    themeObsRef.current = new MutationObserver(() => {
      setIsDark(getResolvedTheme() === 'dark')
    })
    themeObsRef.current.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    // Sync immediately on mount
    setIsDark(getResolvedTheme() === 'dark')
    return () => themeObsRef.current?.disconnect()
  }, [])

  // ── 2. IntersectionObserver: hide when footer enters viewport ─────────────
  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer) return

    footerObsRef.current = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { root: null, threshold: 0 }
    )
    footerObsRef.current.observe(footer)
    return () => footerObsRef.current?.disconnect()
  }, [location.pathname]) // re-observe after route change

  // ── 3. Lock body scroll while mobile menu is open ─────────────────────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // ── 4. Close mobile menu on route change ─────────────────────────────────
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  const isActive = (to) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  // Derived colours from current theme
  const navBg      = isDark ? '#000'                     : '#fff'
  const navBorder  = isDark ? 'rgba(255,255,255,0.08)'  : 'rgba(0,0,0,0.08)'
  const textColour = isDark ? '#fff'                     : '#000'
  const logoFilter = isDark ? 'brightness(0) invert(1)' : 'brightness(0)'

  return (
    <>
      {/* ── Fixed wrapper ────────────────────────────────────────────────── */}
      <div
        style={{
          position:   'fixed',
          top:        0,
          left:       0,
          right:      0,
          zIndex:     200,
          transform:  hidden ? 'translateY(-100%)' : 'translateY(0)',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease',
          willChange: 'transform',
        }}
      >
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0,   opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ── Bar ────────────────────────────────────────────────────── */}
          <div
            style={{
              height:       '64px',
              padding:      '0 clamp(1rem, 5vw, 2rem)',
              background:   navBg,
              borderBottom: `1px solid ${navBorder}`,
              transition:   'background 0.3s ease, border-color 0.3s ease',
              display:      'flex',
              alignItems:   'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              style={{
                display:    'none',
                background: 'none',
                border:     'none',
                color:      textColour,
                padding:    '0.5rem',
                fontSize:   '1.4rem',
                cursor:     'pointer',
                lineHeight: 1,
                transition: 'color 0.3s ease',
              }}
            >
              {menuOpen ? '✕' : '☰'}
            </button>

            {/* Desktop links */}
            <nav
              className="nav-desktop"
              aria-label="Main navigation"
              style={{ display: 'none', gap: '2.25rem', alignItems: 'center' }}
            >
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 + i * 0.06 }}
                >
                  <Link
                    to={l.to}
                    style={{
                      fontSize:    '0.875rem',
                      fontWeight:  isActive(l.to) ? 700 : 400,
                      color:       textColour,
                      textDecoration: 'none',
                      letterSpacing: '0.03em',
                      paddingBottom: '2px',
                      borderBottom: isActive(l.to)
                        ? `2px solid ${textColour}`
                        : '2px solid transparent',
                      transition: 'opacity 0.2s ease, border-color 0.2s ease, color 0.3s ease',
                    }}
                    onMouseEnter={e => { if (!isActive(l.to)) e.currentTarget.style.opacity = '0.5' }}
                    onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Logo */}
            <MotionLink
              to="/"
              className="logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              whileHover={{ scale: 1.05 }}
              style={{
                display:        'flex',
                alignItems:     'center',
                textDecoration: 'none',
                marginLeft:     'auto',
                marginTop:      '6px',
              }}
            >
              <img
                src="/dc-logo.png"
                alt="DigitalCraft Innovations MW"
                style={{
                  height:     '68px',
                  width:      'auto',
                  objectFit:  'contain',
                  filter:     logoFilter,
                  transition: 'filter 0.3s ease',
                }}
                onError={e => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.nextSibling.style.display = 'flex'
                }}
              />
              <span
                style={{
                  display:       'none',
                  alignItems:    'center',
                  fontSize:      '1rem',
                  fontWeight:    800,
                  color:         textColour,
                  letterSpacing: '-0.02em',
                  transition:    'color 0.3s ease',
                }}
              >
                DIGITAL
                <span style={{ fontWeight: 400, marginLeft: '0.35rem' }}>CRAFT</span>
              </span>
            </MotionLink>
          </div>
        </motion.nav>
      </div>

      {/* ── Mobile slide-in menu ─────────────────────────────────────────── */}
      <motion.div
        initial={false}
        animate={{ x: menuOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        style={{
          position:   'fixed',
          top:        '64px',
          left:       0,
          right:      0,
          bottom:     0,
          background: navBg,
          zIndex:     199,
          padding:    '2rem',
          overflowY:  'auto',
          transition: 'background 0.3s ease',
        }}
        className="mobile-menu"
        aria-hidden={!menuOpen}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {NAV_LINKS.map(l => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize:     '1.6rem',
                fontWeight:   isActive(l.to) ? 700 : 500,
                color:        isActive(l.to) ? textColour : `${textColour}88`,
                padding:      '0.75rem 0',
                borderBottom: `1px solid ${textColour}18`,
                textDecoration: 'none',
                display:      'block',
                transition:   'color 0.2s ease',
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </motion.div>

      <style>{`
        @media (min-width: 768px) {
          .nav-desktop     { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
          .mobile-menu     { display: none !important; }
        }
        @media (max-width: 767px) {
          .mobile-menu-btn { display: flex !important; align-items: center; }
          .logo {
            position:  absolute !important;
            left:      50% !important;
            transform: translateX(-50%) !important;
            margin-left: 0 !important;
          }
        }
      `}</style>
    </>
  )
}
