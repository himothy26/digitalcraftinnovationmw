import { motion } from 'framer-motion'

const CLIENTS = [
  { name: 'Sensational Bites' },
  { name: 'Infinity Electronics' },
  { name: 'APIH' },
  { name: 'Perspective Brand' },
  { name: 'HMD' },
  { name: 'YvesPro' },
]

export default function ClientLogos() {
  return (
    <section style={{
      padding: 'clamp(2rem, 4vw, 3rem) clamp(1rem, 5vw, 2rem)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{
          textAlign: 'center', fontSize: '0.72rem',
          color: 'var(--text-muted)', letterSpacing: '0.14em',
          textTransform: 'uppercase', fontWeight: 700,
          marginBottom: '1.5rem',
        }}>
          Trusted by
        </p>
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          justifyContent: 'center', alignItems: 'center',
          gap: 'clamp(1.5rem, 4vw, 3rem)',
        }}>
          {CLIENTS.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              style={{
                fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                fontWeight: 700, letterSpacing: '0.04em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                transition: 'color 0.25s ease',
                cursor: 'default',
              }}
              whileHover={{ color: 'var(--accent)' }}
            >
              {client.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
