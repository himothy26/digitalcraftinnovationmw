import { motion } from 'framer-motion'
import { Zap, Target, Heart } from 'lucide-react'

const VALUES = [
  {
    icon: Zap,
    label: 'Speed with Quality',
    desc: 'Fast turnarounds without cutting corners — every deliverable is polished.',
    color: '#f59e0b',
  },
  {
    icon: Target,
    label: 'Results First',
    desc: 'Every design decision is tied to a business outcome, not just aesthetics.',
    color: '#00b4cc',
  },
  {
    icon: Heart,
    label: 'Client Partnership',
    desc: 'We treat your brand like our own — invested in your long-term success.',
    color: '#ef4444',
  },
]

export default function OurValues() {
  return (
    <section style={{
      padding: 'clamp(3rem, 6vw, 5rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700,
            display: 'block', marginBottom: '1rem',
          }}>
            What Drives Us
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
          }}>
            Our Values
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'clamp(1.25rem, 3vw, 2rem)',
        }}>
          {VALUES.map((v, i) => {
            const Icon = v.icon
            return (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  padding: 'clamp(1.5rem, 3vw, 2rem)',
                  borderRadius: '20px',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-card)',
                }}
              >
                <div style={{
                  width: '52px', height: '52px', borderRadius: '14px',
                  background: `${v.color}18`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem',
                }}>
                  <Icon size={24} style={{ color: v.color }} />
                </div>
                <h3 style={{
                  fontSize: '1.05rem', fontWeight: 800,
                  color: 'var(--text-primary)', marginBottom: '0.5rem',
                }}>
                  {v.label}
                </h3>
                <p style={{
                  fontSize: '0.9rem', color: 'var(--text-secondary)',
                  lineHeight: 1.7, margin: 0,
                }}>
                  {v.desc}
                </p>
                <div style={{
                  width: '36px', height: '3px', borderRadius: '2px',
                  background: v.color, marginTop: '1.25rem',
                }} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
