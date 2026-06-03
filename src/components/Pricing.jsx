import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PriceModal from './PriceModal'

const PRICING_CARDS = [
  {
    title: '',
    desc: 'Flyers, posters, invitations, menus and all print design services.',
    image: '/portfolio/design-pricing.webp',
    color: '#10b981',
    accent: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    tag: 'Designs pricing',
  },
  {
    title: '',
    desc: 'Social media graphics, campaign packages and digital marketing services.',
    image: '/portfolio/marketing2.jpg',
    color: '#ef4444',
    accent: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    tag: 'Digital Marketing pricing',
  },
]

export default function Pricing() {
  const [priceCard, setPriceCard] = useState(null)

  return (
    <section style={{
      padding: 'clamp(5rem, 10vw, 8rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg)',
      minHeight: '100vh',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 7vw, 5rem)' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1rem',
          }}>
            
          </span>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 6vw, 3.8rem)', fontWeight: 900,
            letterSpacing: '-0.04em', color: 'var(--text-primary)',
            marginBottom: '1.5rem', lineHeight: 1.1,
          }}>
            How can we assist you today?
          </h1>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 'clamp(1.1rem, 2.2vw, 1.3rem)',
            lineHeight: 1.8, maxWidth: '540px', margin: '0 auto 2rem',
          }}>
            View our pricing lists below
            
          </p>
        </motion.div>

        {/* Two big price list cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(1.5rem, 4vw, 2.5rem)',
        }}>
          {PRICING_CARDS.map((card, i) => (
            <motion.button
              key={card.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPriceCard(card)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'block',
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                transition: 'box-shadow 0.3s ease',
                position: 'relative',
              }}
            >
              {/* Image */}
              <div style={{
                position: 'relative',
                aspectRatio: '16/10',
                overflow: 'hidden',
                background: card.accent,
              }}>
                <img
                  src={card.image}
                  alt={card.title}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover', display: 'block',
                    transition: 'transform 0.5s ease',
                  }}
                  onError={e => { e.currentTarget.style.opacity = '0' }}
                />
                {/* Gradient overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 55%)`,
                  pointerEvents: 'none',
                }} />
                {/* Tag badge */}
                <div style={{
                  position: 'absolute', top: '1rem', left: '1rem',
                  padding: '0.35rem 0.9rem', borderRadius: '999px',
                  background: card.color, color: '#fff',
                  fontSize: '0.72rem', fontWeight: 700,
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                }}>
                  {card.tag}
                </div>
                {/* "View prices" label at bottom of image */}
                <div style={{
                  position: 'absolute', bottom: '1rem', left: '1rem',
                  color: '#fff', fontSize: '0.82rem', fontWeight: 600,
                  opacity: 0.9,
                }}>
                  Tap to view full price list →
                </div>
              </div>

              {/* Card body */}
              <div style={{ padding: '1.5rem 1.75rem 1.75rem' }}>
                <h2 style={{
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)', fontWeight: 800,
                  color: 'var(--text-primary)', marginBottom: '0.6rem',
                  letterSpacing: '-0.02em',
                }}>
                  {card.title}
                </h2>
                <p style={{
                  fontSize: '0.92rem', color: 'var(--text-secondary)',
                  lineHeight: 1.65, margin: '0 0 1.25rem',
                }}>
                  {card.desc}
                </p>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.6rem 1.4rem', borderRadius: '40px',
                  background: card.accent, color: '#fff',
                  fontWeight: 700, fontSize: '0.88rem',
                }}>
                  View Price List
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            marginTop: 'clamp(3rem, 6vw, 4.5rem)',
            textAlign: 'center',
            padding: 'clamp(2rem, 4vw, 3rem)',
            borderRadius: '20px',
            border: '1px solid var(--border)',
            background: 'var(--bg-card)',
          }}
        >
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: 'var(--text-secondary)', marginBottom: '1.25rem',
          }}>
            Need something custom? We'll build a package around your goals.
          </p>
          <Link to="/contact" style={{
            display: 'inline-block', padding: '0.85rem 2.4rem',
            borderRadius: '40px', background: 'var(--accent)', color: '#fff',
            fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none',
            transition: 'opacity 0.2s ease',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Get a Custom Quote
          </Link>
        </motion.div>
      </div>

      {priceCard && <PriceModal card={priceCard} onClose={() => setPriceCard(null)} />}
    </section>
  )
}
