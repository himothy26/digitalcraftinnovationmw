import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Datasets



const BRAND_IDENTITY = [
  { id: 'b1',  title: 'Perspective Brand',       subtitle: 'Brand Identity',  image: '/portfolio/perspective-brand.webp' },
  { id: 'b2',  title: 'Sensational Bites',        subtitle: 'Brand Identity',  image: '/portfolio/sensational-bites.webp' },
  { id: 'b3',  title: 'Infinity Electronics',     subtitle: 'Brand Identity',  image: '/portfolio/infinity-electronics.webp' },
  { id: 'b4',  title: 'Infinity Glasses',         subtitle: 'Brand Identity',  image: '/portfolio/infinity-glasses.webp' },
  { id: 'b5',  title: 'HMD',                      subtitle: 'Brand Identity',  image: '/portfolio/hmd.webp' },
  { id: 'b6',  title: 'PD Brand',                 subtitle: 'Brand Identity',  image: '/portfolio/pd.webp' },
  { id: 'b7',  title: 'BA Brand',                 subtitle: 'Brand Identity',  image: '/portfolio/ba.webp' },
  { id: 'b8',  title: 'APIH',                     subtitle: 'Brand Identity',  image: '/portfolio/apih.webp' },
  { id: 'b9',  title: 'DC Logo',                  subtitle: 'Brand Identity',  image: '/portfolio/DC LOGO PNG.webp' },
  { id: 'b10', title: 'YvesPro Audit',            subtitle: 'Brand Identity',  image: '/portfolio/yvespro-audit.webp' },
  { id: 'b11', title: 'Perspective Malawi Merch', subtitle: 'Brand Identity',  image: '/portfolio/perspective  mALAWI mERCH.webp' },
  { id: 'b12', title: 'Perspective 5',            subtitle: 'Brand Identity',  image: '/portfolio/perspective 5.webp' },
  { id: 'b13', title: 'Provider Partner',         subtitle: 'Brand Identity',  image: '/portfolio/provider-partner.webp' },
  { id: 'b14', title: 'DC Still',                 subtitle: 'Brand Identity',  image: '/portfolio/dc-still.webp' },
]

const PRINT_VISUAL = [
  { id: 'd1',  title: 'Cupcake Menu',             subtitle: 'Print Design',    image: '/portfolio/cupcake-menu.webp' },
  { id: 'd2',  title: 'Design Pricing',           subtitle: 'Print Design',    image: '/portfolio/design-pricing.webp' },
  { id: 'd3',  title: 'Bridal Shower',            subtitle: 'Print Design',    image: '/portfolio/bridal-shower.webp' },
  { id: 'd4',  title: 'DC Posters Catalogue',     subtitle: 'Print Design',    image: '/portfolio/DC pOSTERS CATALOGUE P4.webp' },
  { id: 'd5',  title: 'Pray More Brown',          subtitle: 'Print Design',    image: '/portfolio/PRAY MORE 3 brown.webp' },
  { id: 'd6',  title: 'Pray More',                subtitle: 'Print Design',    image: '/portfolio/PRAY MORE.webp' },
  { id: 'd7',  title: 'Pray More Alt',            subtitle: 'Print Design',    image: '/portfolio/pray-more.webp' },
  { id: 'd8',  title: 'Marketing Pricing',        subtitle: 'Print Design',    image: '/portfolio/marketing-pricing.webp' },
  { id: 'd9',  title: 'Marketing 2',              subtitle: 'Print Design',    image: '/portfolio/marketing2.webp' },
  { id: 'd10', title: 'APIH Training',            subtitle: 'Print Design',    image: '/portfolio/apih-training.webp' },
]

const SOCIAL_CAMPAIGNS = [
  { id: 'm1', title: 'DC Monday Add',             subtitle: 'Social Campaign', image: '/portfolio/dc monday add.webp' },
  { id: 'm2', title: 'DC Wednesday Add May',      subtitle: 'Social Campaign', image: '/portfolio/dc wenesdaay add may 2.webp' },
  { id: 'm3', title: 'DC Martyrs Day',            subtitle: 'Social Campaign', image: '/portfolio/dc-martyrs-day.webp' },
  { id: 'm4', title: 'DC Monday 1',               subtitle: 'Social Campaign', image: '/portfolio/dc-monday-1.webp' },
  { id: 'm5', title: 'DC Monday 2',               subtitle: 'Social Campaign', image: '/portfolio/dc-monday-2.webp' },
  { id: 'm6', title: 'DC Monday Add Alt',         subtitle: 'Social Campaign', image: '/portfolio/dc-monday-add.webp' },
  { id: 'm7', title: 'Monday',                    subtitle: 'Social Campaign', image: '/portfolio/MONDAY.webp' },
]

const ALL_IMAGES = [...BRAND_IDENTITY, ...PRINT_VISUAL, ...SOCIAL_CAMPAIGNS]

const CATEGORIES = [
  { key: 'all',      label: 'All',               count: null, items: ALL_IMAGES },
  { key: 'brand',    label: 'Brand Systems',      count: 14,   items: BRAND_IDENTITY },
  { key: 'print',    label: 'Marketing Design',   count: 10,   items: PRINT_VISUAL },
  { key: 'social',   label: 'Campaign Visuals',   count: 7,    items: SOCIAL_CAMPAIGNS },
]

// MarqueeStrip



const marqueeCSS = `
@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 55s linear infinite;
}
.marquee-track:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
}
`

function MarqueeStrip({ onImageClick }) {
  const doubled = [...ALL_IMAGES, ...ALL_IMAGES]
  return (
    <div style={{ overflow: 'hidden', width: '100%', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
      <style>{marqueeCSS}</style>
      <div className="marquee-track">
        {doubled.map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            onClick={() => onImageClick(img, ALL_IMAGES)}
            role="button"
            tabIndex={0}
            aria-label={`View ${img.title}`}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onImageClick(img, ALL_IMAGES) }}
            style={{
              flexShrink: 0,
              width: '200px',
              height: '130px',
              marginRight: '12px',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            <img
              src={img.image}
              alt={img.title}
              loading="lazy"
              decoding="async"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

// CategoryTabs

function CategoryTabs({ activeKey, onChange }) {
  return (
    <div style={{
      display: 'flex', gap: '0.4rem',
      overflowX: 'auto', scrollbarWidth: 'none',
      WebkitOverflowScrolling: 'touch',
      paddingBottom: '0.25rem',
      marginBottom: 'clamp(2rem, 4vw, 3rem)',
    }}>
      {CATEGORIES.map(cat => {
        const active = activeKey === cat.key
        return (
          <button
            key={cat.key}
            onClick={() => onChange(cat.key)}
            aria-pressed={active}
            aria-label={`Show ${cat.label}`}
            style={{
              flexShrink: 0,
              padding: '0.45rem 1.1rem',
              borderRadius: '6px',
              border: active ? 'none' : '1px solid var(--border)',
              background: active ? 'var(--text-primary)' : 'transparent',
              color: active ? 'var(--bg)' : 'var(--text-secondary)',
              fontSize: '0.8rem', fontWeight: 600,
              cursor: 'pointer', whiteSpace: 'nowrap',
              letterSpacing: '0.01em',
              transition: 'all 0.18s ease',
            }}
          >
            {cat.label}{cat.count !== null ? ` (${cat.count})` : ''}
          </button>
        )
      })}
    </div>
  )
}

// BentoFeatured

function BentoCard({ item, aspectRatio, onImageClick, allImages, delay = 0 }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onClick={() => onImageClick(item, allImages)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button" tabIndex={0} aria-label={`View ${item.title}`}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onImageClick(item, allImages) }}
      style={{
        borderRadius: '20px', overflow: 'hidden', cursor: 'pointer',
        aspectRatio, position: 'relative', background: '#111',
      }}
    >
      <img
        src={item.image} alt={item.title}
        loading="lazy" decoding="async"
        style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.5s ease',
        }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)',
      }} />
      <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', right: '1.25rem' }}>
        <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 0.3rem' }}>
          {item.subtitle}
        </p>
        <h3 style={{ fontSize: 'clamp(0.95rem, 2vw, 1.15rem)', fontWeight: 800,
          color: '#fff', margin: 0, lineHeight: 1.2 }}>
          {item.title}
        </h3>
      </div>
    </motion.div>
  )
}

function BentoFeatured({ items, onImageClick }) {
  const [hero, ...rest] = items.slice(0, 3)
  return (
    <div className="bento-featured" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
      <BentoCard
        item={hero}
        aspectRatio="21/9"
        onImageClick={onImageClick}
        allImages={items}
        delay={0}
      />
      <div
        className="bento-featured-rest"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          marginTop: '1rem',
        }}
      >
        {rest.map((item, i) => (
          <BentoCard
            key={item.id}
            item={item}
            aspectRatio="4/3"
            onImageClick={onImageClick}
            allImages={items}
            delay={(i + 1) * 0.08}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 767px) {
          .bento-featured-rest {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
            margin-top: 0.75rem !important;
          }
        }
      `}</style>
    </div>
  )
}

// PortfolioGrid (desktop grid + mobile swipe carousel)

const gridCSS = `
.pg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}
.pg-grid-item { position: relative; border-radius: 16px; overflow: hidden;
  cursor: pointer; aspect-ratio: 4/3; background: #111; }
.pg-grid-item img { width: 100%; height: 100%; object-fit: cover; display: block;
  transition: transform 0.4s ease; }
.pg-grid-item:hover img { transform: scale(1.06); }
.pg-curtain { position: absolute; inset: 0; background: rgba(0,0,0,0.62);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  opacity: 0; transition: opacity 0.25s ease; padding: 1rem; text-align: center; }
.pg-grid-item:hover .pg-curtain { opacity: 1; }

@media (max-width: 767px) {
  .pg-grid {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    gap: 0.75rem;
    padding-bottom: 0.5rem;
  }
  .pg-grid-item {
    flex-shrink: 0;
    width: 72vw;
    max-width: 280px;
    scroll-snap-align: start;
    aspect-ratio: 4/3;
  }
  .pg-curtain {
    opacity: 1;
    background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 55%);
    align-items: flex-start;
    justify-content: flex-end;
    padding: 0.75rem;
  }
}
`

function PortfolioGrid({ items, onImageClick }) {
  return (
    <>
      <style>{gridCSS}</style>
      <div className="pg-grid">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            className="pg-grid-item"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.28) }}
            onClick={() => onImageClick(item, items)}
            role="button" tabIndex={0} aria-label={`View ${item.title}`}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onImageClick(item, items) }}
          >
            <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
            <div className="pg-curtain">
              <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.75)', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 0.25rem' }}>
                {item.subtitle}
              </p>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#fff', margin: 0, lineHeight: 1.25 }}>
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

// Lightbox

function Lightbox({ image, allImages, onClose, onPrev, onNext }) {
  const touchStartX = useRef(null)
  const currentIndex = allImages.findIndex(img => img.id === image.id)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  const onTouchStart = e => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd = e => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) { delta < 0 ? onNext() : onPrev() }
    touchStartX.current = null
  }

  return (
    <AnimatePresence>
      <motion.div
        key="lb-overlay"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        role="dialog" aria-modal="true" aria-label={`Lightbox: ${image.title}`}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.93)',
          zIndex: 2000, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}
      >
        <button onClick={onClose} aria-label="Close lightbox" style={{
          position: 'absolute', top: '1.25rem', right: '1.25rem',
          background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff', fontSize: '1.4rem', fontWeight: 700,
          width: '44px', height: '44px', borderRadius: '50%',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 2001,
        }}>×</button>

        {allImages.length > 1 && (
          <button onClick={e => { e.stopPropagation(); onPrev() }} aria-label="Previous image" style={{
            position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff', fontSize: '1.6rem', width: '44px', height: '44px',
            borderRadius: '50%', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', zIndex: 2001,
          }}>‹</button>
        )}

        {allImages.length > 1 && (
          <button onClick={e => { e.stopPropagation(); onNext() }} aria-label="Next image" style={{
            position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff', fontSize: '1.6rem', width: '44px', height: '44px',
            borderRadius: '50%', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', zIndex: 2001,
          }}>›</button>
        )}

        <motion.div
          key={image.id}
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.22 }}
          onClick={e => e.stopPropagation()}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: '1rem', maxWidth: '90vw' }}
        >
          <img src={image.image} alt={image.title}
            style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain',
              borderRadius: '12px', display: 'block' }} />
          <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600,
            textAlign: 'center', margin: 0 }}>{image.title}</p>
          {allImages.length > 1 && (
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem', margin: 0 }}>
              {currentIndex + 1} / {allImages.length}
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// Main Component



export default function PortfolioGallery() {
  const [activeTab, setActiveTab] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const openLightbox = useCallback((image, allImages) => {
    setLightbox({ image, allImages })
  }, [])

  const closeLightbox = useCallback(() => setLightbox(null), [])

  const prevImage = useCallback(() => {
    if (!lightbox) return
    const idx = lightbox.allImages.findIndex(img => img.id === lightbox.image.id)
    const prev = (idx - 1 + lightbox.allImages.length) % lightbox.allImages.length
    setLightbox(lb => ({ ...lb, image: lb.allImages[prev] }))
  }, [lightbox])

  const nextImage = useCallback(() => {
    if (!lightbox) return
    const idx = lightbox.allImages.findIndex(img => img.id === lightbox.image.id)
    const next = (idx + 1) % lightbox.allImages.length
    setLightbox(lb => ({ ...lb, image: lb.allImages[next] }))
  }, [lightbox])

  const activeCat = CATEGORIES.find(c => c.key === activeTab)
  const gridItems = activeTab === 'all' ? ALL_IMAGES.slice(3) : activeCat.items.slice(3)
  const bentoItems = activeTab === 'all' ? ALL_IMAGES : activeCat.items

  return (
    <section style={{
      padding: 'clamp(4rem, 8vw, 7rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <span style={{
            fontSize: '0.72rem', color: 'var(--accent)', letterSpacing: '0.16em',
            textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '1.25rem',
          }}>Selected Work</span>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: 900,
              letterSpacing: '-0.05em', color: 'var(--text-primary)',
              lineHeight: 1.0, margin: 0, maxWidth: '600px',
            }}>Work that speaks<br />for itself.</h2>
            <p style={{
              color: 'var(--text-secondary)', fontSize: '0.92rem',
              lineHeight: 1.7, maxWidth: '280px', margin: 0,
            }}>
              Branding, print, and campaigns crafted for real businesses across Malawi.
            </p>
          </div>
        </motion.div>

        {/* Marquee */}
        <MarqueeStrip onImageClick={openLightbox} />

        {/* Tabs */}
        <CategoryTabs activeKey={activeTab} onChange={setActiveTab} />

        {/* Bento featured (first 3) */}
        <AnimatePresence mode="wait">
          <motion.div key={`bento-${activeTab}`}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}>
            {bentoItems.length >= 3 && (
              <BentoFeatured items={bentoItems} onImageClick={openLightbox} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Remaining items — grid on desktop, swipe carousel on mobile */}
        <AnimatePresence mode="wait">
          <motion.div key={`grid-${activeTab}`}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            {gridItems.length > 0 && (
              <PortfolioGrid items={gridItems} onImageClick={openLightbox} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {lightbox && (
        <Lightbox
          image={lightbox.image}
          allImages={lightbox.allImages}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  )
}
