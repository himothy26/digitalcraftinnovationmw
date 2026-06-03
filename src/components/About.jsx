import { motion } from 'framer-motion'
import { Palette, Megaphone, Tag, Package } from 'lucide-react'

const PILLARS = [
  {
    icon: Palette,
    title: 'Design That Sells',
    desc: 'Every pixel is intentional. We create visuals that stop the scroll, communicate your value instantly, and make people want what you are offering.',
    color: '#f59e0b',
  },
  {
    icon: Megaphone,
    title: 'Marketing That Moves',
    desc: 'From social media campaigns to promotional flyers, we craft content that reaches the right people, builds trust, and drives real action.',
    color: '#ef4444',
  },
  {
    icon: Tag,
    title: 'Branding That Sticks',
    desc: 'A strong brand is your most valuable asset. We build identities that are consistent, memorable, and built to grow with your business.',
    color: '#00b4cc',
  },
  {
    icon: Package,
    title: 'Products That Pop',
    desc: 'Whether it is a menu, a catalogue, or merchandise, we present your products in a way that makes customers reach for their wallets.',
    color: '#10b981',
  },
]

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--bg)', padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 5vw, 2rem)' }}>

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
            lineHeight: 1.75, maxWidth: '680px', margin: '0 auto 1.5rem',
          }}>
            DigitalCraft Innovations MW is a full-service creative agency based in Blantyre, Malawi.
            Founded in 2024, we help businesses across Malawi and Africa build brands that compete
            on a global stage — through design, digital marketing, and smart business solutions.
          </p>
          <p style={{
            color: 'var(--text-muted)', fontSize: 'clamp(0.9rem, 1.8vw, 1rem)',
            lineHeight: 1.75, maxWidth: '620px', margin: '0 auto',
          }}>
            From a startup needing its first logo to an established business ready to dominate
            social media, we bring the same level of craft, strategy, and commitment to every project.
            Our work speaks for itself — and so do our clients.
          </p>
        </motion.div>

        {/* 4 pillars grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 'clamp(1.25rem, 3vw, 2rem)',
        }}>
          {PILLARS.map((p, i) => {
            const Icon = p.icon
            return (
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
                  transition: 'box-shadow 0.25s ease, transform 0.25s ease',
                }}
              >
                <div style={{
                  width: '56px', height: '56px', borderRadius: '16px',
                  background: `${p.color}18`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1rem',
                }}>
                  <Icon size={26} style={{ color: p.color }} />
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
            )
          })}
        </div>

      </div>
    </section>
  )
}
