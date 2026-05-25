import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CTABanner() {
  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 6rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--accent)',
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 900,
            letterSpacing: '-0.03em', color: '#fff',
            marginBottom: '1rem', lineHeight: 1.1,
          }}>
            Ready to build something great?
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.7, marginBottom: '2rem',
          }}>
            Tell us about your project and we will get back to you within 24 hours.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" style={{
              padding: '0.9rem 2.2rem', borderRadius: '40px',
              background: '#fff', color: 'var(--accent)',
              fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none',
              transition: 'opacity 0.2s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Start a Project
            </Link>
            <Link to="/portfolio" style={{
              padding: '0.9rem 2.2rem', borderRadius: '40px',
              border: '2px solid rgba(255,255,255,0.7)',
              color: '#fff', background: 'transparent',
              fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none',
              transition: 'opacity 0.2s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              View Our Work
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
