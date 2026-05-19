export default function BackgroundLayer() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        backgroundImage: "url('/bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(10px)',
        // Scale slightly to hide blur edge artifacts at the viewport boundary
        transform: 'scale(1.05)',
      }}
    >
      {/* Theme-aware overlay — integrates blur with light/dark themes */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--bg)',
          opacity: 0.72,
        }}
      />
    </div>
  )
}
