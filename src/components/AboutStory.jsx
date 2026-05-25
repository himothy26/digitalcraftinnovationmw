import { motion } from 'framer-motion'

export default function AboutStory() {
  return (
    <section style={{
      padding: 'clamp(5rem, 10vw, 8rem) clamp(1rem, 5vw, 2rem) clamp(3rem, 6vw, 4rem)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700,
            display: 'block', marginBottom: '1.25rem',
          }}>
            Our Story
          </span>
          <h1 style={{
            fontSize: 'clamp(2.2rem, 6vw, 4rem)', fontWeight: 900,
            letterSpacing: '-0.04em', color: 'var(--text-primary)',
            lineHeight: 1.05, marginBottom: '1.5rem',
          }}>
            Built in Blantyre. Designed for the world.
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'var(--text-secondary)', lineHeight: 1.75,
            maxWidth: '680px', margin: '0 auto 2rem',
          }}>
            DigitalCraft Innovations MW is a full-service creative agency helping
            Malawian and African businesses build brands that compete globally.
          </p>
          <p style={{
            fontSize: '1rem', color: 'var(--text-muted)',
            lineHeight: 1.7, maxWidth: '600px', margin: '0 auto',
          }}>
            Founded in 2024 and based in Blantyre, we combine design, digital marketing,
            and business automation to deliver end-to-end solutions that drive real growth.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
