import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function ImageModal({ project, isOpen, onClose }) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  if (!project) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.9)',
              backdropFilter: 'blur(16px)',
              zIndex: 1000,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />

          {/* Centering shell — sits above backdrop, pointer-events none so clicks pass through to backdrop */}
          <div style={{
            position: 'fixed', inset: 0,
            zIndex: 1001,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(1rem, 4vw, 2rem)',
            pointerEvents: 'none',
          }}>
            <motion.div
              key="modal"
              initial={{ scale: 0.85, opacity: 0, y: 32 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 32 }}
              transition={{ type: 'spring', damping: 24, stiffness: 340 }}
              style={{
                pointerEvents: 'auto',   /* re-enable clicks on the modal itself */
                width: '100%',
                maxWidth: '680px',
                maxHeight: 'calc(100vh - clamp(2rem, 8vw, 4rem))',
                background: 'var(--bg-card)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close"
                style={{
                  position: 'absolute', top: '0.85rem', right: '0.85rem',
                  background: 'rgba(0,0,0,0.6)', border: 'none',
                  borderRadius: '50%', width: '38px', height: '38px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', zIndex: 2,
                  backdropFilter: 'blur(8px)', color: 'white',
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.85)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.6)'}
              >
                <X size={18} />
              </button>

              {/* Image — fills width, height constrained */}
              <div style={{
                flex: '1 1 auto',
                minHeight: 0,
                background: '#111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}>
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                    maxHeight: 'clamp(220px, 55vh, 480px)',
                  }}
                />
              </div>

              {/* Info */}
              <div style={{
                flex: '0 0 auto',
                padding: 'clamp(1rem, 3vw, 1.5rem) clamp(1rem, 3vw, 1.75rem)',
                borderTop: '1px solid var(--border)',
              }}>
                <span style={{
                  display: 'inline-block',
                  padding: '0.2rem 0.65rem',
                  borderRadius: '999px',
                  background: 'var(--accent)22',
                  color: 'var(--accent)',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                  marginBottom: '0.6rem',
                }}>
                  {project.category}
                </span>

                <h3 style={{
                  fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginBottom: '0.25rem',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                }}>
                  {project.title}
                </h3>

                <p style={{
                  fontSize: '0.82rem',
                  color: 'var(--accent)',
                  fontWeight: 600,
                  marginBottom: '0.5rem',
                }}>
                  {project.subtitle}
                </p>

                <p style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {project.shortText}
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
