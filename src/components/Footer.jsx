import { Link } from 'react-router-dom'

const QUICK_LINKS = [
  { label: 'Home',      to: '/'          },
  { label: 'About',     to: '/about'     },
  { label: 'Services',  to: '/services'  },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Pricing',   to: '/pricing'   },
  { label: 'Contact',   to: '/contact'   },
]

const SERVICES = [
  'Digital Marketing',
  'Brand Identity',
  'Business Automation',
  'Product Development',
  'Print & Design',
]

const linkStyle = {
  color: 'var(--text-muted)',
  textDecoration: 'none',
  fontSize: '0.88rem',
  lineHeight: 2,
  display: 'block',
  transition: 'color 0.2s ease',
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
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'clamp(2rem, 4vw, 3rem)',
        paddingBottom: 'clamp(2rem, 4vw, 3rem)',
      }}>

        {/* Column 1 — Brand */}
        <div>
          <img
            src="/dc-logo.png"
            alt="DigitalCraft Innovations MW"
            style={{ height: '48px', width: 'auto', filter: 'brightness(0) invert(1)', marginBottom: '1rem' }}
            onError={e => { e.currentTarget.style.display = 'none' }}
          />
          <p style={{
            fontSize: '0.88rem', color: 'var(--text-muted)',
            lineHeight: 1.7, marginBottom: '1.25rem', maxWidth: '240px',
          }}>
            Full-service creative agency in Blantyre, Malawi — building brands that compete globally.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {[
              { label: 'Instagram', href: 'https://instagram.com/digitalcraftmw' },
              { label: 'Facebook',  href: 'https://facebook.com/digitalcraftmw' },
              { label: 'LinkedIn',  href: 'https://linkedin.com/company/digitalcraftmw' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                style={{
                  fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)',
                  textDecoration: 'none', padding: '0.35rem 0.75rem',
                  border: '1px solid var(--border)', borderRadius: '6px',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--accent)'
                  e.currentTarget.style.borderColor = 'var(--accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--text-muted)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2 — Quick Links */}
        <div>
          <h4 style={{
            fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem',
          }}>
            Quick Links
          </h4>
          {QUICK_LINKS.map(l => (
            <Link key={l.to} to={l.to} style={linkStyle}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Column 3 — Services */}
        <div>
          <h4 style={{
            fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem',
          }}>
            Services
          </h4>
          {SERVICES.map(s => (
            <Link key={s} to="/about" style={linkStyle}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              {s}
            </Link>
          ))}
        </div>

        {/* Column 4 — Contact */}
        <div>
          <h4 style={{
            fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)',
            letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem',
          }}>
            Contact
          </h4>
          <a href="mailto:info@digitalcraftmw.com" style={{ ...linkStyle, wordBreak: 'break-all' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            info@digitalcraftmw.com
          </a>
          <a href="https://wa.me/265995571999" target="_blank" rel="noopener noreferrer" style={linkStyle}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            WhatsApp Us
          </a>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 2, margin: 0 }}>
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
        alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem',
      }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          {`© ${year} DigitalCraft Innovations MW. All rights reserved.`}
        </span>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Blantyre, Malawi
        </span>
      </div>
    </footer>
  )
}
