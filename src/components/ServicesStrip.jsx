import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

// Inline SVG illustrations — no external deps, no CDN
const DesignIllustration = () => (
  <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
    {/* Canvas / artboard */}
    <rect x="30" y="20" width="140" height="100" rx="8" fill="#1a1a2e" stroke="#00b4cc" strokeWidth="1.5"/>
    <rect x="42" y="32" width="116" height="76" rx="4" fill="#0d0d1a"/>
    {/* Color palette circles */}
    <circle cx="55" cy="48" r="8" fill="#f59e0b"/>
    <circle cx="75" cy="48" r="8" fill="#ef4444"/>
    <circle cx="95" cy="48" r="8" fill="#10b981"/>
    <circle cx="115" cy="48" r="8" fill="#00b4cc"/>
    {/* Brush stroke lines */}
    <path d="M50 70 Q80 60 110 72 Q140 84 150 70" stroke="#00b4cc" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    <path d="M50 82 Q85 74 115 85 Q140 92 150 82" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" fill="none" strokeDasharray="4 2"/>
    {/* Pencil */}
    <rect x="155" y="30" width="8" height="40" rx="2" fill="#f59e0b" transform="rotate(-25 159 50)"/>
    <polygon points="155,68 163,68 159,78" fill="#fcd34d" transform="rotate(-25 159 50)"/>
    {/* Stars */}
    <circle cx="60" cy="130" r="3" fill="#00b4cc" opacity="0.5"/>
    <circle cx="160" cy="135" r="2" fill="#f59e0b" opacity="0.5"/>
    <circle cx="110" cy="145" r="2" fill="#10b981" opacity="0.4"/>
  </svg>
)

const MarketingIllustration = () => (
  <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
    {/* Phone frame */}
    <rect x="70" y="15" width="70" height="120" rx="12" fill="#1a1a2e" stroke="#00b4cc" strokeWidth="1.5"/>
    <rect x="78" y="28" width="54" height="80" rx="4" fill="#0d0d1a"/>
    {/* Home bar */}
    <rect x="90" y="120" width="30" height="4" rx="2" fill="#333"/>
    {/* Notch */}
    <rect x="96" y="20" width="18" height="5" rx="2.5" fill="#333"/>
    {/* Social post on screen */}
    <rect x="82" y="33" width="46" height="32" rx="3" fill="#10b98122"/>
    <rect x="82" y="33" width="46" height="32" rx="3" stroke="#10b981" strokeWidth="0.8"/>
    <circle cx="89" cy="40" r="4" fill="#10b981"/>
    <rect x="96" y="37" width="25" height="3" rx="1.5" fill="#444"/>
    <rect x="96" y="43" width="18" height="2.5" rx="1.25" fill="#333"/>
    <rect x="82" y="70" width="46" height="8" rx="2" fill="#f59e0b22"/>
    <rect x="82" y="70" width="46" height="8" rx="2" stroke="#f59e0b" strokeWidth="0.8"/>
    {/* Likes/hearts floating */}
    <text x="148" y="55" fontSize="14" fill="#ef4444" opacity="0.9">♥</text>
    <text x="158" y="40" fontSize="10" fill="#ef4444" opacity="0.6">♥</text>
    <text x="165" y="65" fontSize="8" fill="#f59e0b" opacity="0.5">★</text>
    {/* Upward arrows = growth */}
    <path d="M30 130 L30 90 L50 90" stroke="#00b4cc" strokeWidth="1.5" fill="none"/>
    <polyline points="28,95 30,90 32,95" fill="#00b4cc" stroke="#00b4cc" strokeWidth="1"/>
    <circle cx="30" cy="90" r="3" fill="#00b4cc"/>
    <circle cx="50" cy="90" r="3" fill="#00b4cc"/>
    <circle cx="50" cy="110" r="3" fill="#f59e0b"/>
    <path d="M50 110 L70 95" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeDasharray="3 2"/>
  </svg>
)

const BrandingIllustration = () => (
  <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
    {/* Shield / badge shape */}
    <path d="M110 20 L150 38 L150 80 Q150 118 110 135 Q70 118 70 80 L70 38 Z"
      fill="#1a1a2e" stroke="#f59e0b" strokeWidth="1.5"/>
    {/* Inner shield */}
    <path d="M110 32 L138 46 L138 80 Q138 107 110 120 Q82 107 82 80 L82 46 Z"
      fill="#0d0d1a"/>
    {/* Logo mark inside */}
    <text x="97" y="88" fontSize="22" fontWeight="900" fill="#00b4cc" fontFamily="serif">DC</text>
    {/* Stars around shield */}
    <text x="45" y="50" fontSize="12" fill="#f59e0b" opacity="0.7">✦</text>
    <text x="168" y="50" fontSize="10" fill="#f59e0b" opacity="0.6">✦</text>
    <text x="55" y="110" fontSize="8" fill="#00b4cc" opacity="0.5">✦</text>
    <text x="162" y="110" fontSize="9" fill="#00b4cc" opacity="0.5">✦</text>
    {/* Color swatches below */}
    <rect x="82" y="142" width="14" height="10" rx="2" fill="#00b4cc"/>
    <rect x="100" y="142" width="14" height="10" rx="2" fill="#f59e0b"/>
    <rect x="118" y="142" width="14" height="10" rx="2" fill="#10b981"/>
    <rect x="136" y="142" width="14" height="10" rx="2" fill="#ef4444"/>
  </svg>
)

const PrintIllustration = () => (
  <svg viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
    {/* Printer body */}
    <rect x="50" y="60" width="120" height="55" rx="8" fill="#1a1a2e" stroke="#10b981" strokeWidth="1.5"/>
    {/* Paper coming out */}
    <rect x="70" y="45" width="80" height="35" rx="3" fill="#f0f0f0" stroke="#10b981" strokeWidth="1"/>
    {/* Lines on paper */}
    <rect x="78" y="52" width="50" height="3" rx="1.5" fill="#10b981" opacity="0.6"/>
    <rect x="78" y="59" width="38" height="2.5" rx="1.25" fill="#f59e0b" opacity="0.5"/>
    <rect x="78" y="65" width="44" height="2.5" rx="1.25" fill="#00b4cc" opacity="0.5"/>
    {/* Printer slot */}
    <rect x="58" y="75" width="104" height="6" rx="2" fill="#0d0d1a"/>
    {/* Buttons */}
    <circle cx="145" cy="90" r="5" fill="#10b981"/>
    <circle cx="158" cy="90" r="5" fill="#f59e0b"/>
    {/* Paper below */}
    <rect x="72" y="112" width="76" height="28" rx="3" fill="#f8f8f8" stroke="#444" strokeWidth="0.8"/>
    <rect x="80" y="118" width="48" height="3" rx="1.5" fill="#00b4cc" opacity="0.7"/>
    <rect x="80" y="125" width="36" height="2.5" rx="1.25" fill="#333" opacity="0.4"/>
    <rect x="80" y="131" width="42" height="2.5" rx="1.25" fill="#333" opacity="0.3"/>
  </svg>
)

const SERVICES = [
  {
    id: 1,
    label: 'Design & Print',
    headline: 'Visuals That Stop the Scroll',
    desc: 'Flyers, posters, menus, invitations — every piece designed to communicate value at a glance.',
    color: '#00b4cc',
    bg: 'rgba(0,180,204,0.06)',
    border: 'rgba(0,180,204,0.2)',
    Illustration: DesignIllustration,
  },
  {
    id: 2,
    label: 'Digital Marketing',
    headline: 'Campaigns That Convert',
    desc: 'Social media graphics, weekly post packages, and campaign content that builds audiences and drives sales.',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.06)',
    border: 'rgba(16,185,129,0.2)',
    Illustration: MarketingIllustration,
  },
  {
    id: 3,
    label: 'Brand Identity',
    headline: 'Brands Built to Last',
    desc: 'Logos, colour systems, typography, and brand guidelines that create recognition and trust.',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.06)',
    border: 'rgba(245,158,11,0.2)',
    Illustration: BrandingIllustration,
  },
  {
    id: 4,
    label: 'Print Solutions',
    headline: 'Print That Makes an Impression',
    desc: 'Business cards, catalogues, signage, and merchandise — tangible brand assets your customers keep.',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.06)',
    border: 'rgba(239,68,68,0.2)',
    Illustration: PrintIllustration,
  },
]

export default function ServicesStrip() {
  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 4.5rem)' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1rem',
          }}>
            What We Do
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            marginBottom: '1rem', lineHeight: 1.1,
          }}>
            End-to-end creative solutions
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.1rem)',
            lineHeight: 1.7, maxWidth: '520px', margin: '0 auto',
          }}>
            From the first sketch to the final print — we handle every touchpoint of your brand.
          </p>
        </motion.div>

        {/* Service cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'clamp(1.25rem, 3vw, 2rem)',
          marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
        }}>
          {SERVICES.map((s, i) => {
            const Illus = s.Illustration
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                style={{
                  borderRadius: '20px',
                  border: `1px solid ${s.border}`,
                  background: s.bg,
                  overflow: 'hidden',
                  cursor: 'default',
                  transition: 'box-shadow 0.3s ease',
                }}
              >
                {/* Illustration area */}
                <div style={{
                  height: '160px', padding: '1rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'var(--bg-card)',
                  borderBottom: `1px solid ${s.border}`,
                }}>
                  <Illus />
                </div>

                {/* Text area */}
                <div style={{ padding: '1.5rem' }}>
                  <span style={{
                    fontSize: '0.68rem', fontWeight: 700, color: s.color,
                    textTransform: 'uppercase', letterSpacing: '0.1em',
                    display: 'block', marginBottom: '0.5rem',
                  }}>
                    {s.label}
                  </span>
                  <h3 style={{
                    fontSize: '1.1rem', fontWeight: 800,
                    color: 'var(--text-primary)', marginBottom: '0.6rem',
                    letterSpacing: '-0.01em',
                  }}>
                    {s.headline}
                  </h3>
                  <p style={{
                    fontSize: '0.88rem', color: 'var(--text-secondary)',
                    lineHeight: 1.65, margin: 0,
                  }}>
                    {s.desc}
                  </p>
                  <div style={{
                    width: '32px', height: '3px', borderRadius: '2px',
                    background: s.color, marginTop: '1.25rem',
                  }} />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center' }}
        >
          <Link to="/pricing" style={{
            display: 'inline-block', padding: '0.85rem 2.4rem',
            borderRadius: '40px', background: 'var(--accent)', color: '#fff',
            fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none',
            transition: 'opacity 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            View Pricing
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
