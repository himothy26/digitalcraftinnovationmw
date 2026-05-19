import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import { Globe, Palette, Smartphone, Megaphone, Database, Code, X } from 'lucide-react';

const SERVICE_CARDS = [
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    desc: 'Social media graphics, campaign flyers, SEO and content strategy that turns followers into customers.',
    fullDesc: 'Your brand deserves to be seen. We create scroll-stopping social media graphics, weekly quote posts, campaign flyers, and SEO-optimised content that builds a loyal audience and drives real engagement. Whether you are launching a product or growing your online presence, we craft a consistent digital voice that turns followers into customers.',
    color: '#ef4444',
    image: '/portfolio/dc-monday-add.jpg',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    desc: 'Logos, colour palettes and brand guidelines that make you unforgettable.',
    fullDesc: 'Your brand is more than a logo. It is the first impression you make on every customer. We craft complete brand identities including logos, colour palettes, typography systems, and brand guidelines that ensure you look professional and consistent everywhere. From partnership announcements to full rebrands, we build identities that people remember and trust.',
    color: '#f59e0b',
    image: '/portfolio/perspective-brand.jpg',
  },
  {
    icon: Smartphone,
    title: 'Print & Digital Design',
    desc: 'Event invitations, flyers, posters and social media templates that leave a lasting impression.',
    fullDesc: 'From wedding invitations to corporate event posters, we design print and digital materials that leave a lasting impression. Our work spans event stationery, promotional flyers, social media templates, and branded posters, all crafted with attention to detail, colour harmony, and your audience in mind.',
    color: '#10b981',
    image: '/portfolio/bridal-shower.jpg',
  },
  {
    icon: Database,
    title: 'Business Automation',
    desc: 'Cloud workflows, ICT consulting and audit tools that make your business run smarter.',
    fullDesc: 'Stop doing manually what a system can do for you. We design procurement audit tools, set up cloud-based workflows, and provide ICT consulting that transforms your operations from end to end. From reducing paperwork to automating approvals and reporting, we help your business run faster, smarter, and with fewer errors.',
    color: '#3b82f6',
    image: '/portfolio/ba.jpg',
  },
  {
    icon: Code,
    title: 'Product Development',
    desc: 'Product catalogues, menu design and pricing flyers that make your offerings impossible to ignore.',
    fullDesc: 'Great products deserve great presentation. We design professional product catalogues, pricing flyers, menu layouts, and merchandise branding that make your offerings impossible to ignore. Whether you are a food business, retailer, or startup, we translate your product into a visual story that sells, both in print and online.',
    color: '#8b5cf6',
    image: '/portfolio/pd.jpg',
  },
]

// Mini modal for service card click
function ServiceModal({ card, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  return (
    <AnimatePresence>
      <>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)',
            backdropFilter: 'blur(14px)', zIndex: 1000, cursor: 'pointer',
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
              width: '100%', maxWidth: '640px',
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

            {/* Image */}
            <div style={{ background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <img src={card.image} alt={card.title}
                style={{ width: '100%', maxHeight: 'clamp(200px, 45vh, 360px)', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: `${card.color}22`, pointerEvents: 'none' }} />
            </div>

            {/* Info */}
            <div style={{ padding: 'clamp(1.2rem, 3vw, 1.75rem)' }}>
              <span style={{
                display: 'inline-block', padding: '0.2rem 0.65rem', borderRadius: '999px',
                background: `${card.color}22`, color: card.color,
                fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.09em',
                textTransform: 'uppercase', marginBottom: '0.65rem',
              }}>
                {card.title}
              </span>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                {card.fullDesc}
              </p>
              <Link to="/services" onClick={onClose} style={{
                display: 'inline-block', marginTop: '1.25rem',
                padding: '0.65rem 1.5rem', borderRadius: '40px',
                background: card.color, color: '#fff',
                fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none',
              }}>
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </>
    </AnimatePresence>
  )
}

import { useEffect } from 'react';

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const [activeCard, setActiveCard] = useState(null)

  return (
  <>
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(5rem, 15vh, 8rem) clamp(1rem, 5vw, 2rem) 4rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Video Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <video autoPlay loop muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
          <source src="/videos/13139071_3372_1440_30fps.mp4" type="video/mp4" />
        </video>
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'radial-gradient(circle, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.72) 100%)',
        }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '800px', margin: '0 auto' }}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontSize: 'clamp(2rem, 8vw, 5rem)',
            fontWeight: 700, lineHeight: 1.1,
            letterSpacing: '-0.04em', color: '#fff',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)',
            marginBottom: 'clamp(1rem, 3vw, 1.5rem)',
            textAlign: 'center',
          }}
        >
          {t.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{
            fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)',
            color: '#f0f0f0', maxWidth: 'min(600px, 90vw)',
            lineHeight: 1.6, marginBottom: 'clamp(2rem, 5vw, 2.5rem)',
            textShadow: '0 1px 2px rgba(0,0,0,0.2)',
            textAlign: 'center', margin: '0 auto clamp(2rem, 5vw, 2.5rem)',
          }}
        >
          {t.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ display: 'flex', gap: 'clamp(0.75rem, 2vw, 1rem)', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <MagneticButton href="/services" style={{
            padding: 'clamp(0.7rem, 2vw, 0.85rem) clamp(1.6rem, 4vw, 2rem)',
            borderRadius: '40px', background: '#fff', color: '#000',
            fontWeight: 600, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
            border: 'none', boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
          }}>
            {t.viewServices}
          </MagneticButton>
          <MagneticButton href="/contact" style={{
            padding: 'clamp(0.7rem, 2vw, 0.85rem) clamp(1.6rem, 4vw, 2rem)',
            borderRadius: '40px', border: '1px solid #fff', color: '#fff',
            background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)',
            fontWeight: 600, fontSize: 'clamp(0.85rem, 2vw, 0.95rem)',
          }}>
            {t.getInTouch}
          </MagneticButton>
        </motion.div>
      </div>

      <Link to="/services" style={{
        position: 'absolute', bottom: 'clamp(1.5rem, 4vw, 2.5rem)',
        color: '#fff', display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem',
        letterSpacing: '0.08em', zIndex: 2, textDecoration: 'none',
      }}>
        ↓
      </Link>
    </section>

    {/* Services image grid */}
    <section style={{ padding: 'clamp(4rem, 8vw, 6rem) clamp(1rem, 5vw, 2rem)', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header — centred */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span style={{
            fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.12em',
            textTransform: 'uppercase', fontWeight: 600, display: 'block', marginBottom: '0.75rem',
          }}>
            What We Do
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700,
            letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: '0.75rem',
          }}>
            Our Services
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: '1rem',
            maxWidth: '520px', margin: '0 auto', lineHeight: 1.7,
          }}>
            Click any service to learn how we can transform your business.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'clamp(1rem, 2.5vw, 1.5rem)',
        }}>
          {SERVICE_CARDS.map((svc, i) => {
            const Icon = svc.icon
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => setActiveCard(svc)}
                style={{
                  borderRadius: '18px', overflow: 'hidden',
                  border: '1px solid var(--border)', background: 'var(--bg-card)',
                  cursor: 'pointer', textAlign: 'center',
                }}
              >
                {/* Image */}
                <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                  <img
                    src={svc.image} alt={svc.title}
                    loading="lazy" decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: `linear-gradient(135deg, ${svc.color}bb 0%, rgba(0,0,0,0.5) 100%)`,
                  }} />
                  <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '48px', height: '48px', borderRadius: '14px',
                    background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={24} color="#fff" />
                  </div>
                </div>
                {/* Text — centred */}
                <div style={{ padding: '1.1rem 1.2rem 1.3rem', textAlign: 'center' }}>
                  <h3 style={{
                    fontSize: '1rem', fontWeight: 700,
                    color: 'var(--text-primary)', marginBottom: '0.35rem',
                  }}>
                    {svc.title}
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {svc.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <Link to="/services" style={{
            display: 'inline-block', padding: '0.85rem 2.2rem',
            borderRadius: '40px', background: 'var(--accent)', color: '#fff',
            fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none',
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Service modal */}
    {activeCard && <ServiceModal card={activeCard} onClose={() => setActiveCard(null)} />}
  </>
  );
}
