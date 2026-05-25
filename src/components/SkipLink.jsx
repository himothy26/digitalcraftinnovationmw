export default function SkipLink() {
  return (
    <a
      href="#main-content"
      style={{
        position: 'fixed',
        top: '1rem',
        left: '1rem',
        zIndex: 9999,
        padding: '0.75rem 1rem',
        background: 'var(--accent)',
        color: 'white',
        borderRadius: '6px',
        fontSize: '0.9rem',
        fontWeight: 600,
        textDecoration: 'none',
        transform: 'translateY(-120%)',
        transition: 'transform 0.2s ease',
      }}
      onFocus={e => { e.currentTarget.style.transform = 'translateY(0)' }}
      onBlur={e => { e.currentTarget.style.transform = 'translateY(-120%)' }}
    >
      Skip to main content
    </a>
  )
}
