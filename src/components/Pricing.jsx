import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check, Mail } from 'lucide-react'
import PriceModal from './PriceModal'

const PRICING_TIERS = [
  {
    title: 'Design & Print',
    from: 'MWK 5,000',
    color: '#10b981',
    features: ['Flyers & Posters', 'Event Invitations', 'Menus & Catalogues', 'Business Cards', 'Social Media Templates'],
    cta: 'Get a Quote',
    ctaTo: '/contact',
  },
  {
    title: 'Digital Marketing',
    from: 'MWK 15,000',
    color: '#00b4cc',
    features: ['Social Media Graphics', 'Weekly Post Packages', 'Campaign Flyers', 'SEO Content', 'Brand Voice Strategy'],
    cta: 'Get a Quote',
    ctaTo: '/contact',
    featured: true,
  },
  {
    title: 'Custom Package',
    from: "Let's talk",
    color: '#8b5cf6',
    features: ['Brand Identity', 'Web Development', 'Business Automation', 'Full-Service Retainer', 'Tailored to your needs'],
    cta: 'Contact Us',
    ctaTo: '/contact',
  },
]

const PRICING_CARDS = [
  {
    title: 'Design & Print Pricing',
    desc: 'Flyers, posters, invitations, menus and all print design services.',
    image: '/portfolio/design-pricing.webp',
    color: '#10b981',
  },
  {
    title: 'Marketing Pricing',
    desc: 'Social media graphics, campaign packages and digital marketing services.',
    image: '/portfolio/marketing2.webp',
    color: '#ef4444',
  },
]

export default function Pricing() {
  const [priceCard, setPriceCard] = useState(null)

  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 4rem)' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1rem',
          }}>
            Pricing
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            marginBottom: '1rem', lineHeight: 1.1,
          }}>
            Clear rates. No surprises.
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.1rem)',
            lineHeight: 1.7, maxWidth: '520px', margin: '0 auto',
          }}>
            Choose a plan or contact us for a custom quote.
          </p>
        </motion.div>

        {/* Pricing tiers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(1rem, 3vw, 2rem)',
          marginBottom: 'clamp(3rem, 6vw, 4rem)',
        }}>
          {PRICING_TIERS.map((tier, i) => (
            <motion.div
              key={tier.title}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                borderRadius: '20px', overflow: 'hidden',
                border: tier.featured ? `2px solid ${tier.color}` : '1px solid var(--border)',
                background: 'var(--bg-card)',
                boxShadow: tier.featured ? `0 8px 32px ${tier.color}22` : 'none',
                display: 'flex', flexDirection: 'column',
                position: 'relative',
              }}
            >
              {tier.featured && (
                <div style={{
                  position: 'absolute', top: '1rem', right: '1rem',
                  padding: '0.2rem 0.65rem', borderRadius: '999px',
                  background: tier.color, color: '#fff',
                  fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}>
                  Popular
                </div>
              )}
              <div style={{ padding: 'clamp(1.5rem, 3vw, 2rem)' }}>
                <div style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: tier.color, marginBottom: '1rem',
                }} />
                <h3 style={{
                  fontSize: '1.2rem', fontWeight: 800,
                  color: 'var(--text-primary)', marginBottom: '0.5rem',
                }}>
                  {tier.title}
                </h3>
                <p style={{
                  fontSize: '0.8rem', color: 'var(--text-muted)',
                  marginBottom: '1.5rem',
                }}>
                  Starting from
                </p>
                <p style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2rem)', fontWeight: 900,
                  color: tier.color, letterSpacing: '-0.03em',
                  marginBottom: '1.5rem',
                }}>
                  {tier.from}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem' }}>
                  {tier.features.map(f => (
                    <li key={f} style={{
                      display: 'flex', alignItems: 'center', gap: '0.6rem',
                      fontSize: '0.88rem', color: 'var(--text-secondary)',
                      padding: '0.4rem 0',
                      borderBottom: '1px solid var(--border)',
                    }}>
                      <Check size={14} style={{ color: tier.color, flexShrink: 0 }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to={tier.ctaTo} style={{
                  display: 'block', textAlign: 'center',
                  padding: '0.8rem 1.5rem', borderRadius: '40px',
                  background: tier.featured ? tier.color : 'transparent',
                  color: tier.featured ? '#fff' : tier.color,
                  border: `2px solid ${tier.color}`,
                  fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none',
                  transition: 'opacity 0.2s ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  {tier.cta}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View full price lists */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          style={{ textAlign: 'center' }}
        >
          <p style={{
            fontSize: '0.9rem', color: 'var(--text-muted)',
            marginBottom: '1.25rem',
          }}>
            Want to see the full price list?
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {PRICING_CARDS.map(card => (
              <button
                key={card.title}
                onClick={() => setPriceCard(card)}
                style={{
                  padding: '0.65rem 1.5rem', borderRadius: '40px',
                  border: '1px solid var(--border)', background: 'transparent',
                  color: 'var(--text-secondary)', fontWeight: 600,
                  fontSize: '0.88rem', cursor: 'pointer',
                  transition: 'border-color 0.2s ease, color 0.2s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.color = 'var(--accent)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--text-secondary)'
                }}
              >
                {card.title}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {priceCard && <PriceModal card={priceCard} onClose={() => setPriceCard(null)} />}
    </section>
  )
}
