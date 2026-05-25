import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download } from 'lucide-react'

export default function PriceModal({ card, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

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
          padding: 'clamp(1rem,4vw,2rem)', pointerEvents: 'none',
        }}>
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 28 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 28 }}
            transition={{ type: 'spring', damping: 24, stiffness: 340 }}
            style={{
              pointerEvents: 'auto', width: '100%', maxWidth: '700px',
              background: 'var(--bg-card)', borderRadius: '20px', overflow: 'hidden',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
              display: 'flex', flexDirection: 'column', position: 'relative',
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
            <div style={{ background: '#000', overflow: 'hidden' }}>
              <img src={card.image} alt={card.title}
                style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', display: 'block' }} />
            </div>
            <div style={{
              padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexWrap: 'wrap', gap: '1rem',
            }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {card.desc}
                </p>
              </div>
              <a href={card.image} download style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.65rem 1.25rem', borderRadius: '40px',
                background: card.color, color: '#fff', fontWeight: 600,
                fontSize: '0.88rem', textDecoration: 'none', whiteSpace: 'nowrap',
              }}>
                <Download size={16} /> Download
              </a>
            </div>
          </motion.div>
        </div>
      </>
    </AnimatePresence>
  )
}
