import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'

// Sign up at formspree.io and replace with your form ID
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID'

const inputStyle = {
  width: '100%',
  padding: '0.875rem 1rem',
  borderRadius: '8px',
  border: '1px solid var(--border)',
  background: 'var(--bg-card)',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
  fontFamily: 'inherit',
  transition: 'border-color 0.2s ease',
  outline: 'none',
}

const errorStyle = {
  ...inputStyle,
  borderColor: '#ef4444',
}

const labelStyle = {
  display: 'block',
  marginBottom: '0.4rem',
  fontSize: '0.88rem',
  fontWeight: 600,
  color: 'var(--text-primary)',
}

export default function ContactForm() {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // null | 'success' | 'error'
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!fields.name.trim() || fields.name.length < 2)   e.name    = 'Name must be at least 2 characters'
    if (!fields.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email  = 'Please enter a valid email address'
    if (!fields.subject.trim() || fields.subject.length < 5) e.subject = 'Subject must be at least 5 characters'
    if (!fields.message.trim() || fields.message.length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setLoading(true)
    setStatus(null)
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(fields),
      })
      if (res.ok) {
        setStatus('success')
        setFields({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        padding: '2rem',
        background: 'var(--bg-card)',
        borderRadius: '16px',
        border: '1px solid var(--border)',
      }}
    >
      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{
              padding: '0.9rem 1rem', borderRadius: '8px', marginBottom: '1.5rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              background: '#10b98122', border: '1px solid #10b981', color: '#10b981',
            }}
          >
            <CheckCircle size={18} />
            <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>
              Message sent. We will get back to you within 24 hours.
            </span>
          </motion.div>
        )}
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{
              padding: '0.9rem 1rem', borderRadius: '8px', marginBottom: '1.5rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              background: '#ef444422', border: '1px solid #ef4444', color: '#ef4444',
            }}
          >
            <AlertCircle size={18} />
            <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>
              Something went wrong. Please try again or email us directly.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

        {/* Name + Email row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
          <div>
            <label htmlFor="name" style={labelStyle}>Name *</label>
            <input
              id="name" name="name" type="text"
              value={fields.name} onChange={handleChange}
              placeholder="Your full name"
              style={errors.name ? errorStyle : inputStyle}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = errors.name ? '#ef4444' : 'var(--border)'}
            />
            {errors.name && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" style={labelStyle}>Email *</label>
            <input
              id="email" name="email" type="email"
              value={fields.email} onChange={handleChange}
              placeholder="your@email.com"
              style={errors.email ? errorStyle : inputStyle}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = errors.email ? '#ef4444' : 'var(--border)'}
            />
            {errors.email && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.email}</p>}
          </div>
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="subject" style={labelStyle}>Subject *</label>
          <input
            id="subject" name="subject" type="text"
            value={fields.subject} onChange={handleChange}
            placeholder="What is this about?"
            style={errors.subject ? errorStyle : inputStyle}
            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
            onBlur={e => e.target.style.borderColor = errors.subject ? '#ef4444' : 'var(--border)'}
          />
          {errors.subject && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.subject}</p>}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" style={labelStyle}>
            Message *
            <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.78rem', marginLeft: '0.5rem' }}>
              ({fields.message.length}/1000)
            </span>
          </label>
          <textarea
            id="message" name="message" rows={6}
            value={fields.message} onChange={handleChange}
            placeholder="Tell us about your project or what you need..."
            style={{
              ...(errors.message ? errorStyle : inputStyle),
              resize: 'vertical', minHeight: '130px',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
            onBlur={e => e.target.style.borderColor = errors.message ? '#ef4444' : 'var(--border)'}
          />
          {errors.message && <p style={{ color: '#ef4444', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.message}</p>}
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          style={{
            padding: '0.9rem 2rem', borderRadius: '10px', border: 'none',
            background: loading ? 'var(--text-muted)' : 'var(--accent)', color: 'white',
            fontSize: '0.95rem', fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            alignSelf: 'flex-start',
          }}
        >
          <Send size={17} />
          {loading ? 'Sending...' : 'Send Message'}
        </motion.button>

        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
          We respond within 24 hours on business days.
        </p>
      </form>

      <style>{`
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  )
}
