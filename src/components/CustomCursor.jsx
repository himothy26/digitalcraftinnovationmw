import { useEffect } from 'react'

export default function CustomCursor() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth <= 768) return

    const dot  = document.getElementById('c-dot')
    const ring = document.getElementById('c-ring')
    if (!dot || !ring) return

    const move = (e) => {
      dot.style.transform  = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      ring.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`
    }

    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [])

  if (typeof window !== 'undefined' && window.innerWidth <= 768) return null

  return (
    <>
      <div
        id="c-dot"
        style={{
          position: 'fixed', top: 0, left: 0,
          width: '8px', height: '8px',
          borderRadius: '50%',
          backgroundColor: '#f0f0f0',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          willChange: 'transform',
        }}
      />
      <div
        id="c-ring"
        style={{
          position: 'fixed', top: 0, left: 0,
          width: '32px', height: '32px',
          borderRadius: '50%',
          border: '2px solid #f0f0f0',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          transition: 'transform 0.08s linear',
          willChange: 'transform',
        }}
      />
    </>
  )
}
