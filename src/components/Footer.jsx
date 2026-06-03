import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Sun, Moon, Monitor } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const SocialIcons = {
  IG: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37a4 4 0 1 1-3.37-3.37" />
      <line x1="16.5" y1="7.5" x2="16.51" y2="7.5" />
    </svg>
  ),
  FB: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  LI: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V9h4z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
}


const QUICK_LINKS = [
  { label: 'Home',      to: '/'          },
  { label: 'Pricing',   to: '/pricing'   },
  { label: 'About',     to: '/about'     },
  { label: 'Contact',   to: '/contact'   },
]

const SERVICES = [
  'Digital Marketing',
  'Brand Identity',
  'Business Automation',
  'Product Development',
  'Print & Design',
]

const THEMES = [
  { key: 'dark',  label: 'Dark',  Icon: Moon },
  { key: 'light', label: 'Light', Icon: Sun },
  { key: 'auto',  label: 'Auto',  Icon: Monitor },
]

const linkStyle = {
  color: 'var(--text-muted)',
  textDecoration: 'none',
  fontSize: '0.85rem',
  lineHeight: 2.1,
  display: 'block',
  transition: 'color 0.2s ease',
}

function FooterThemeSwitcher() {
  const { theme } = useAppStore()
  const [current, setCurrent] = useState(theme || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', current === 'auto'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : current)
    localStorage.setItem('theme', current)
  }, [current])

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '2px',
      padding: '3px',
      borderRadius: '8px',
      border: '1px solid var(--border)',
      background: 'var(--bg)',
    }}>
      {THEMES.map(({ key, label, Icon }) => {
        const active = current === key
        return (
          <button
            key={key}
            onClick={() => setCurrent(key)}
            aria-label={`Switch to ${label} theme`}
            title={label}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.35rem',
              padding: '0.3rem 0.65rem',
              borderRadius: '5px',
              border: 'none',
              background: active ? 'var(--bg-card)' : 'transparent',
              color: active ? 'var(--text-primary)' : 'var(--text-muted)',
              fontSize: '0.75rem', fontWeight: active ? 600 : 400,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              boxShadow: active ? '0 1px 3px rgba(0,0,0,0.12)' : 'none',
            }}
          >
            <Icon size={13} />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: 'var(--bg-card)',
      borderTop: '1px solid var(--border)',
      padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 5vw, 2rem) 0',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 'clamp(2rem, 4vw, 3rem)',
        paddingBottom: 'clamp(2rem, 4vw, 3rem)',
      }}>

        {/* Column 1 — Brand */}
        <div style={{ gridColumn: 'span 1' }}>
          <img
            src="/dc-logo.png"
            alt="DigitalCraft Innovations MW"
            style={{ height: '44px', width: 'auto', filter: 'brightness(0) invert(1)', marginBottom: '1rem' }}
            onError={e => { e.currentTarget.style.display = 'none' }}
          />
          <p style={{
            fontSize: '0.85rem', color: 'var(--text-muted)',
            lineHeight: 1.7, marginBottom: '1.5rem', maxWidth: '220px',
          }}>
            Full-service creative agency in Blantyre, Malawi.
          </p>

          {/* Social buttons */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {[
              {
                label: 'IG',
                href: 'https://instagram.com/digitalcraftmw',
                Icon: SocialIcons.IG,
              },
              {
                label: 'FB',
                href: 'https://facebook.com/digitalcraftmw',
                Icon: SocialIcons.FB,
              },
              {
                label: 'LI',
                href: 'https://linkedin.com/company/digitalcraftmw',
                Icon: SocialIcons.LI,
              },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  padding: '0.35rem 0.65rem',
                  border: '1px solid var(--border)',
                  borderRadius: '999px',
                  transition: 'color 0.2s ease, border-color 0.2s ease, background 0.2s ease',
                  background: 'transparent',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--text-primary)'
                  e.currentTarget.style.borderColor = 'var(--text-primary)'
                  e.currentTarget.style.background = 'var(--bg-secondary)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--text-muted)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <span style={{ display: 'inline-flex', color: 'currentColor' }}>
                  <s.Icon />
                </span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2 — Quick Links */}
        <div>
          <h4 style={{
            fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.25rem',
          }}>
            Navigation
          </h4>
          {QUICK_LINKS.map(l => (
            <Link key={l.to} to={l.to} style={linkStyle}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Column 3 — Services */}
        <div>
          <h4 style={{
            fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.25rem',
          }}>
            Services
          </h4>
          {SERVICES.map(s => (
            <Link key={s} to="/about" style={linkStyle}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {s}
            </Link>
          ))}
        </div>

        {/* Column 4 — Contact */}
        <div>
          <h4 style={{
            fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1.25rem',
          }}>
            Contact
          </h4>
          <a href="mailto:info@digitalcraftmw.com" style={{ ...linkStyle, wordBreak: 'break-all' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            info@digitalcraftmw.com
          </a>
          <a href="https://wa.me/265995571999" target="_blank" rel="noopener noreferrer" style={linkStyle}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            WhatsApp
          </a>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 2.1, margin: 0 }}>
            Blantyre, Malawi
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid var(--border)',
        padding: '1.25rem clamp(1rem, 5vw, 2rem)',
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
      }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          {`© ${year} DigitalCraft Innovations MW`}
        </span>
        <FooterThemeSwitcher />
      </div>
    </footer>
  )
}
