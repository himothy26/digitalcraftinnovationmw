import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ImageModal from './ImageModal'

const FEATURED = [
  { id: 1, title: 'Bridal Shower Invite',       category: 'Design',    image: '/portfolio/bridal-shower.webp',       subtitle: 'Event Stationery' },
  { id: 2, title: 'Monday Motivation Brand',    category: 'Branding',  image: '/portfolio/dc-monday-add.webp',       subtitle: 'Social Media' },
  { id: 3, title: 'YvesPro Audit Flyer',        category: 'Design',    image: '/portfolio/yvespro-audit.webp',       subtitle: 'Business Automation' },
  { id: 4, title: 'Infinity Electronics Ad',    category: 'Marketing', image: '/portfolio/infinity-electronics.webp', subtitle: 'Product Marketing' },
  { id: 5, title: 'Perspective Merch',          category: 'Branding',  image: '/portfolio/perspective-brand.webp',   subtitle: 'Brand Identity' },
  { id: 6, title: 'Sensational Bites Menu',     category: 'Marketing', image: '/portfolio/sensational-bites.webp',   subtitle: 'Product Design' },
]

const CATEGORY_COLORS = {
  Design:    '#10b981',
  Branding:  '#f59e0b',
  Marketing: '#ef4444',
}

export default function PortfolioPreview() {
  const [selected, setSelected] = useState(null)

  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 4rem)' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700,
            display: 'block', marginBottom: '1rem',
          }}>
            Our Work
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            marginBottom: '1rem', lineHeight: 1.1,
          }}>
            Crafted for Impact
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.1rem)',
            lineHeight: 1.7, maxWidth: '520px', margin: '0 auto',
          }}>
            A selection of projects across branding, design, and digital.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(1rem, 2.5vw, 1.5rem)',
        }}>
          {FEATURED.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => setSelected(item)}
              style={{
                borderRadius: '18px', overflow: 'hidden',
                border: '1px solid var(--border)', background: 'var(--bg-card)',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                <img
                  src={item.image} alt={item.title}
                  loading="lazy" decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)',
                }} />
                <div style={{
                  position: 'absolute', top: '0.9rem', left: '0.9rem',
                  padding: '0.3rem 0.75rem', borderRadius: '999px',
                  background: `${CATEGORY_COLORS[item.category] || '#00b4cc'}cc`,
                  color: '#fff', fontWeight: 700, fontSize: '0.7rem',
                  textTransform: 'uppercase', letterSpacing: '0.07em',
                }}>
                  {item.category}
                </div>
              </div>
              <div style={{ padding: '1rem 1.25rem 1.25rem' }}>
                <h3 style={{
                  fontSize: '1rem', fontWeight: 700,
                  color: 'var(--text-primary)', marginBottom: '0.25rem',
                }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <Link to="/portfolio" style={{
            display: 'inline-block', padding: '0.85rem 2.2rem',
            borderRadius: '40px', background: 'var(--accent)', color: '#fff',
            fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none',
          }}>
            See full portfolio
          </Link>
        </motion.div>
      </div>

      <ImageModal
        project={selected}
        isOpen={!!selected}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
