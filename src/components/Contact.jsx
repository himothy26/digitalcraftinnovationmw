import ContactForm from './ContactForm'
import { motion } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import { Mail, Phone, MapPin } from 'lucide-react'

const GMAIL = 'https://mail.google.com/mail/?view=cm&to=digitalcraftinnovation@gmail.com&su=Project%20Inquiry'

const contacts = [
  { label: 'Email',    value: 'digitalcraftinnovation@gmail.com', href: GMAIL,                  icon: Mail,    color: '#ea4335' },
  { label: 'Phone',   value: '+265 997 155 999',                  href: 'tel:+265997155999',    icon: Phone,   color: '#34a853' },
  { label: 'Location',value: 'Blantyre, Malawi',                  href: null,                   icon: MapPin,  color: '#6366f1' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
})

export default function Contact() {
  const { theme } = useTheme()

  return (
    <section
      id="contact"
      style={{
        minHeight: '100vh',
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1rem, 5vw, 2rem)',
        background: 'var(--bg)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div {...fadeUp(0)} style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <span style={{
            fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1rem',
          }}>
            Get In Touch
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800,
            letterSpacing: '-0.03em', color: 'var(--text-primary)',
            marginBottom: '1rem', lineHeight: 1.1,
          }}>
            Let's Build Something Great
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            lineHeight: 1.7, maxWidth: '520px', margin: '0 auto',
          }}>
            Have a project in mind? We'd love to hear from you.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="contact-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: 'clamp(2rem, 5vw, 5rem)',
          alignItems: 'start',
        }}>

          {/* Left — contact cards */}
          <motion.div {...fadeUp(0.1)} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {contacts.map(({ label, value, href, icon: Icon, color }) => (
              <motion.div
                key={label}
                whileHover={href ? { scale: 1.03, x: 6 } : {}}
                transition={{ type: 'spring', stiffness: 300 }}
                style={{
                  padding: '1.25rem 1.4rem',
                  borderRadius: '16px',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-card)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  cursor: href ? 'pointer' : 'default',
                }}
                onClick={() => href && window.open(href, '_blank')}
                onMouseEnter={e => href && (e.currentTarget.style.borderColor = color)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                <div style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: `${color}20`, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.2rem', letterSpacing: '0.04em' }}>
                    {label}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {value}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right — form */}
          <motion.div {...fadeUp(0.2)}>
            <ContactForm />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
