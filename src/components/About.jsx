import { motion } from 'framer-motion';

const PILLARS = [
  {
    emoji: '🎨',
    title: 'Design That Sells',
    desc: 'Every pixel is intentional. We create visuals that stop the scroll, communicate your value instantly, and make people want what you are offering.',
    color: '#f59e0b',
  },
  {
    emoji: '📣',
    title: 'Marketing That Moves',
    desc: 'From social media campaigns to promotional flyers, we craft content that reaches the right people, builds trust, and drives action.',
    color: '#ef4444',
  },
  {
    emoji: '🏷️',
    title: 'Branding That Sticks',
    desc: 'A strong brand is your most valuable asset. We build identities that are consistent, memorable, and built to grow with your business.',
    color: '#6366f1',
  },
  {
    emoji: '📦',
    title: 'Products That Pop',
    desc: 'Whether it is a menu, a catalogue, or merchandise, we present your products in a way that makes customers reach for their wallets.',
    color: '#10b981',
  },
]

const STATS = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5',   label: 'Core Services' },
  { value: '2024', label: 'Founded' },
]

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--bg)', padding: 'clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 2rem)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1rem',
          }}>
            Who We Are
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            marginBottom: '1.25rem', lineHeight: 1.1,
          }}>
            We Make Your Brand Impossible to Ignore
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            lineHeight: 1.75, maxWidth: '640px', margin: '0 auto',
          }}>
            DigitalCraft Innovations MW is a creative agency based in Blantyre, Malawi.
            We specialise in design, marketing, branding, and product presentation
            for businesses that want to stand out and grow.
          </p>
        </motion.div>

        {/* 4 pillars grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 'clamp(1.25rem, 3vw, 2rem)',
          marginBottom: 'clamp(3rem, 6vw, 5rem)',
        }}>
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              style={{
                padding: 'clamp(1.5rem, 3vw, 2rem)',
                borderRadius: '20px',
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                cursor: 'default',
              }}
            >
              <div style={{
                fontSize: '2rem', marginBottom: '1rem',
                width: '56px', height: '56px', borderRadius: '16px',
                background: `${p.color}18`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {p.emoji}
              </div>
              <h3 style={{
                fontSize: '1.1rem', fontWeight: 800,
                color: 'var(--text-primary)', marginBottom: '0.6rem',
                letterSpacing: '-0.01em',
              }}>
                {p.title}
              </h3>
              <p style={{
                fontSize: '0.9rem', color: 'var(--text-secondary)',
                lineHeight: 1.7, margin: 0,
              }}>
                {p.desc}
              </p>
              <div style={{
                width: '36px', height: '3px', borderRadius: '2px',
                background: p.color, marginTop: '1.25rem',
              }} />
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1px',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
          }}
        >
          {STATS.map((s, i) => (
            <div key={s.label} style={{
              padding: 'clamp(1.5rem, 3vw, 2rem)',
              background: 'var(--bg-card)',
              textAlign: 'center',
              borderRight: i < STATS.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 900,
                color: 'var(--accent)', letterSpacing: '-0.03em', lineHeight: 1,
                marginBottom: '0.4rem',
              }}>
                {s.value}
              </div>
              <div style={{
                fontSize: '0.8rem', color: 'var(--text-muted)',
                fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
