import { motion } from 'framer-motion'

const TEAM = [
  {
    name: 'DigitalCraft Team',
    role: 'Creative & Strategy',
    bio: 'A dedicated team of designers, marketers, and technologists based in Blantyre, Malawi.',
    initials: 'DC',
  },
]

function Avatar({ initials, color = '#00b4cc' }) {
  return (
    <div style={{
      width: '80px', height: '80px', borderRadius: '50%',
      background: `${color}22`, border: `2px solid ${color}44`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '1.4rem', fontWeight: 800, color,
      margin: '0 auto 1rem',
      flexShrink: 0,
    }}>
      {initials}
    </div>
  )
}

export default function TeamSection() {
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
            The People
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
          }}>
            Meet the Team
          </h2>
        </motion.div>

        <div style={{
          display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
          gap: 'clamp(1.5rem, 3vw, 2.5rem)',
        }}>
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                padding: 'clamp(1.5rem, 3vw, 2rem)',
                borderRadius: '20px',
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                textAlign: 'center',
                maxWidth: '280px', width: '100%',
              }}
            >
              <Avatar initials={member.initials} />
              <h3 style={{
                fontSize: '1.05rem', fontWeight: 800,
                color: 'var(--text-primary)', marginBottom: '0.25rem',
              }}>
                {member.name}
              </h3>
              <p style={{
                fontSize: '0.8rem', color: 'var(--accent)',
                fontWeight: 600, marginBottom: '0.75rem',
              }}>
                {member.role}
              </p>
              <p style={{
                fontSize: '0.88rem', color: 'var(--text-secondary)',
                lineHeight: 1.65, margin: 0,
              }}>
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
