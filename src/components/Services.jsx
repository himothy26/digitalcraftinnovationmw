import { useState } from 'react'
import { motion } from 'framer-motion'
import useAppStore from '../store/useAppStore'
import { translations } from '../translations'
import { Globe, Palette, Megaphone, Database, Code, X } from 'lucide-react'
import PriceModal from './PriceModal'

const iconMap = {
  'Digital Marketing':      { icon: Megaphone,  color: '#ef4444', image: '/portfolio/dc-monday-add.webp' },
  'Business Automation':    { icon: Database,   color: '#3b82f6', image: '/portfolio/ba.webp' },
  'Product Development':    { icon: Code,       color: '#8b5cf6', image: '/portfolio/pd.webp' },
  'Brand Identity':         { icon: Palette,    color: '#f59e0b', image: '/portfolio/perspective-brand.webp' },
  'Print & Digital Design': { icon: Smartphone, color: '#10b981', image: '/portfolio/bridal-shower.webp' },
}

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

function ServiceSection({ service, index }) {
  const meta  = iconMap[service.name] || { icon: Code, color: '#6366f1', image: '' }
  const Icon  = meta.icon
  const even  = index % 2 === 0   // alternate image left / right

  return (
    <motion.section
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: '480px',
        overflow: 'hidden',
        borderRadius: '24px',
        border: '1px solid var(--border)',
        marginBottom: 'clamp(2rem, 4vw, 3rem)',
      }}
      className="service-section"
    >
      {/* Image — alternates left/right */}
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          order: even ? 0 : 1,
          position: 'relative',
          overflow: 'hidden',
          minHeight: '320px',
        }}
      >
        {/* Use <img> with lazy loading for faster perceived performance */}
        <img
          src={meta.image}
          alt={service.name}
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
          }}
        />
        {/* Accent color overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `${meta.color}33`,
        }} />
        {/* Icon badge */}
        <div style={{
          position: 'absolute', bottom: '1.5rem', left: '1.5rem',
          width: '52px', height: '52px', borderRadius: '14px',
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1px solid rgba(255,255,255,0.2)',
        }}>
          <Icon size={24} color="#fff" />
        </div>
      </motion.div>

      {/* Text */}
      <div style={{
        order: even ? 1 : 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(2rem, 5vw, 3.5rem)',
        background: 'var(--bg-card)',
      }}>
        <span style={{
          fontSize: '0.72rem', color: meta.color, letterSpacing: '0.14em',
          textTransform: 'uppercase', fontWeight: 700, marginBottom: '1rem', display: 'block',
        }}>
          Service 0{index + 1}
        </span>
        <h3 style={{
          fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800,
          letterSpacing: '-0.03em', color: 'var(--text-primary)',
          marginBottom: '1rem', lineHeight: 1.15,
        }}>
          {service.name}
        </h3>
        <p style={{
          color: 'var(--text-secondary)', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)',
          lineHeight: 1.75, maxWidth: '420px',
        }}>
          {service.desc}
        </p>

        {/* Accent line */}
        <div style={{
          width: '48px', height: '3px', borderRadius: '2px',
          background: meta.color, marginTop: '2rem',
        }} />
      </div>
    </motion.section>
  )
}

export default function Services() {
  const { language } = useAppStore()
  const t = translations[language].services

  return (
    <section id="services" style={{ padding: 'clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 2rem)', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1rem',
          }}>
            {t.label}
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            marginBottom: '1rem', lineHeight: 1.1,
          }}>
            {t.title}
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.1rem)',
            lineHeight: 1.7, maxWidth: '520px', margin: '0 auto',
          }}>
            {t.subtitle}
          </p>
        </motion.div>

        {/* Full-width service sections */}
        {t.list.map((service, idx) => (
          <ServiceSection key={service.name} service={service} index={idx} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .service-section { grid-template-columns: 1fr !important; }
          .service-section > div:first-child,
          .service-section > div:last-child { order: unset !important; }
        }
      `}</style>
    </section>
  )
}
