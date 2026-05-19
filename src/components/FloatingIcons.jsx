import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, Share2 } from 'lucide-react'

export default function FloatingIcons() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const sharePortfolio = async () => {
    const shareData = {
      title: 'DigitalCraft Innovations MW',
      text: 'Check out DigitalCraft Innovations MW — a creative agency based in Blantyre, Malawi.',
      url: window.location.origin,
    }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch {
        copyToClipboard()
      }
    } else {
      copyToClipboard()
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.origin)
    alert('Link copied to clipboard!')
  }

  return (
    <div style={{
      position: 'fixed', bottom: '2rem', left: '2rem',
      zIndex: 100, display: 'flex', flexDirection: 'column',
      gap: '0.75rem', alignItems: 'flex-start',
    }}>
      {/* Share button — always visible */}
      <motion.button
        onClick={sharePortfolio}
        whileHover={{ scale: 1.1, x: 4 }}
        whileTap={{ scale: 0.9 }}
        style={{
          width: '48px', height: '48px', borderRadius: '50%',
          border: '1px solid var(--border)',
          background: 'var(--accent)', color: 'white',
          cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(0,180,204,0.35)',
        }}
        title="Share this website"
      >
        <Share2 size={20} />
      </motion.button>

      {/* Scroll to top — shows after scrolling */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: '48px', height: '48px', borderRadius: '50%',
              border: '1px solid var(--border)',
              background: 'var(--bg-card)', backdropFilter: 'blur(10px)',
              color: 'var(--text-primary)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
            title="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
