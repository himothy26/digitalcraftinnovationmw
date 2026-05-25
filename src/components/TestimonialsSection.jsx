import { motion } from 'framer-motion'

const TESTIMONIALS = [
  {
    quote: 'DigitalCraft gave our brand a look that finally matched our ambition. The turnaround was fast and the quality excellent.',
    name: 'Sensational Bites',
    role: 'Food Business',
    company: 'Blantyre, Malawi',
  },
  {
    quote: 'Professional, creative, and easy to work with. They understood exactly what we needed and delivered beyond expectations.',
    name: 'Infinity Electronics',
    role: 'Electronics Retail',
    company: 'Malawi',
  },
  {
    quote: 'Our social media presence transformed completely. The graphics are consistently on-brand and our engagement has grown.',
    name: 'Perspective Brand',
    role: 'Streetwear Brand',
    company: 'Malawi',
  },
]

function Stars() {
  return (
    <div style={{ display: 'flex', gap: '3px', marginBottom: '1rem' }}>
      {[1,2,3,4,5].map(n => (
        <svg key={n} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg-card)',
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
            What clients say
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            lineHeight: 1.1,
          }}>
            Real results, real voices
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(1.25rem, 3vw, 2rem)',
        }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                padding: 'clamp(1.5rem, 3vw, 2rem)',
                borderRadius: '20px',
                border: '1px solid var(--border)',
                background: 'var(--bg)',
                display: 'flex', flexDirection: 'column',
              }}
            >
              <Stars />
              <p style={{
                fontSize: '0.95rem', color: 'var(--text-secondary)',
                lineHeight: 1.75, flex: 1, marginBottom: '1.5rem',
                fontStyle: 'italic',
              }}>
                "{t.quote}"
              </p>
              <div>
                <p style={{
                  fontSize: '0.9rem', fontWeight: 700,
                  color: 'var(--text-primary)', margin: '0 0 0.15rem',
                }}>
                  {t.name}
                </p>
                <p style={{
                  fontSize: '0.78rem', color: 'var(--accent)',
                  fontWeight: 600, margin: 0,
                }}>
                  {t.role} — {t.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
