import { motion } from 'framer-motion'

export default function LoadingSpinner() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        zIndex: 9000,
      }}
      aria-label="Loading"
      role="status"
    >
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'var(--accent)',
              display: 'block',
            }}
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export function SkeletonCard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        padding: '1.5rem',
        borderRadius: '12px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)'
      }}
    >
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{
          height: '1.5rem',
          background: 'var(--border)',
          borderRadius: '4px',
          marginBottom: '1rem',
          width: '75%'
        }}
      />
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
        style={{
          height: '1rem',
          background: 'var(--border)',
          borderRadius: '4px',
          marginBottom: '0.5rem',
          width: '100%'
        }}
      />
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
        style={{
          height: '1rem',
          background: 'var(--border)',
          borderRadius: '4px',
          width: '60%'
        }}
      />
    </motion.div>
  )
}

export function SkeletonText({ lines = 3, width = '100%' }) {
  return (
    <div style={{ width }}>
      {Array.from({ length: lines }).map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
          style={{
            height: '1rem',
            background: 'var(--border)',
            borderRadius: '4px',
            marginBottom: '0.5rem',
            width: i === lines - 1 ? '70%' : '100%'
          }}
        />
      ))}
    </div>
  )
}