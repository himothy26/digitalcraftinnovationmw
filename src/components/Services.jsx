import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../translations'
import { Globe, Palette, Smartphone, Megaphone, Database, Code, X, Download } from 'lucide-react'

const iconMap = {
  'Digital Marketing':      { icon: Megaphone,  color: '#ef4444', image: '/portfolio/dc-monday-add.jpg' },
  'Business Automation':    { icon: Database,   color: '#3b82f6', image: '/portfolio/ba.jpg' },
  'Product Development':    { icon: Code,       color: '#8b5cf6', image: '/portfolio/pd.jpg' },
  'Brand Identity':         { icon: Palette,    color: '#f59e0b', image: '/portfolio/perspective-brand.jpg' },
  'Print & Digital Design': { icon: Smartphone, color: '#10b981', image: '/portfolio/bridal-shower.jpg' },
}

const PRICING_CARDS = [
  {
    title: 'Design & Print Pricing',
    desc: 'Flyers, posters, invitations, menus and all print design services.',
    image: '/portfolio/design-pricing.jpg',
    color: '#10b981',
  },
  {
    title: 'Marketing Pricing',
    desc: 'Social media graphics, campaign packages and digital marketing services.',
    image: '/portfolio/marketing2.jpg',
    color: '#ef4444',
  },
]

function PriceModal({ card, onClose }) {
  return (
    <AnimatePresence>
      <>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)',
            backdropFilter: 'blur(16px)', zIndex: 1000, cursor: 'pointer',
          }}
        />
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1001,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 'clamp(1rem, 4vw, 2rem)', pointerEvents: 'none',
        }}>
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 28 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 28 }}
            transition={{ type: 'spring', damping: 24, stiffness: 340 }}
            style={{
              pointerEvents: 'auto',
              width: '100%', maxWidth: '700px',
              background: 'var(--bg-card)',
              borderRadius: '20px', overflow: 'hidden',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
              display: 'flex', flexDirection: 'column',
            }}
          >
            <button onClick={onClose} aria-label="Close" style={{
              position: 'absolute', top: '0.85rem', right: '0.85rem',
              background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%',
              width: '38px', height: '38px', display: 'flex', alignItems: 'center',
              justifyContent: 'center', cursor: 'pointer', zIndex: 2,
              backdropFilter: 'blur(8px)', color: 'white',
            }}>
              <X size={18} />
            </button>

            {/* Full price list image */}
            <div style={{ background: '#000', overflow: 'hidden' }}>
              <img
                src={card.image} alt={card.title}
                style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', display: 'block' }}
              />
            </div>

            {/* Footer */}
            <div style={{
              padding: '1.25rem 1.5rem',
              borderTop: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
            }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {card.desc}
                </p>
              </div>
              <a
                href={card.image}
                download
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.65rem 1.25rem', borderRadius: '40px',
                  background: card.color, color: '#fff',
                  fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                <Download size={16} />
                Download
              </a>
            </div>
          </motion.div>
        </div>
      </>
    </AnimatePresence>
  )
}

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
  const { language } = useLanguage()
  const t = translations[language].services
  const [priceCard, setPriceCard] = useState(null)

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

        {/* Pricing section */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: 'clamp(3rem, 6vw, 5rem)', marginBottom: '2rem' }}
        >
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1rem',
          }}>
            Pricing
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            marginBottom: '0.75rem', lineHeight: 1.1,
          }}>
            Our Rates
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: '1rem',
            maxWidth: '520px', margin: '0 auto', lineHeight: 1.7,
          }}>
            Click a price list to view or download it. For tailor-made services, contact us to discuss your needs and we will craft a custom quote.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'clamp(1rem, 3vw, 2rem)',
          marginBottom: 'clamp(2rem, 4vw, 3rem)',
        }}>
          {PRICING_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => setPriceCard(card)}
              style={{
                borderRadius: '20px', overflow: 'hidden',
                border: '1px solid var(--border)', background: 'var(--bg-card)',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
                <img
                  src={card.image} alt={card.title}
                  loading="lazy" decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)`,
                }} />
                <div style={{
                  position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem',
                  color: '#fff', fontWeight: 700, fontSize: '1rem',
                }}>
                  {card.title}
                </div>
              </div>
              <div style={{ padding: '1rem 1.25rem 1.25rem' }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {card.desc}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600, marginTop: '0.5rem' }}>
                  Click to view full price list
                </p>
              </div>
            </motion.div>
          ))}

          {/* Tailor-made CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              borderRadius: '20px', overflow: 'hidden',
              border: `2px dashed var(--border)`, background: 'transparent',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: '2.5rem 2rem', textAlign: 'center', minHeight: '200px',
            }}
          >
            <div style={{
              width: '52px', height: '52px', borderRadius: '50%',
              background: 'var(--accent)22', display: 'flex',
              alignItems: 'center', justifyContent: 'center', marginBottom: '1rem',
            }}>
              <span style={{ fontSize: '1.5rem' }}>✉️</span>
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Tailor-Made Services
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Need something custom? We work with you to design a package that fits your exact needs and budget.
            </p>
            <a
              href="/contact"
              style={{
                display: 'inline-block', padding: '0.65rem 1.5rem',
                borderRadius: '40px', background: 'var(--accent)', color: '#fff',
                fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none',
              }}
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </div>

      {priceCard && <PriceModal card={priceCard} onClose={() => setPriceCard(null)} />}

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
