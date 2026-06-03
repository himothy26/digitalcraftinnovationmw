import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import ImageModal from './ImageModal'

// Data

const CATEGORIES = {
  branding: {
    label: 'Branding',
    items: [
      { id: 'br-1', title: 'Perspective Brand',   subtitle: 'Full brand identity system',  image: '/portfolio/perspective-brand.webp' },
      { id: 'br-2', title: 'Sensational Bites',   subtitle: 'Food brand identity',          image: '/portfolio/sensational-bites.webp' },
      { id: 'br-3', title: 'Infinity Glasses',    subtitle: 'Eyewear campaign',             image: '/portfolio/infinity-glasses.webp' },
      { id: 'br-4', title: 'Provider Partner',    subtitle: 'Partnership branding',         image: '/portfolio/provider-partner.webp' },
      { id: 'br-5', title: 'DC Still',            subtitle: 'Brand photography',            image: '/portfolio/dc-still.webp' },
      { id: 'br-6', title: 'BA Brand',            subtitle: 'Corporate identity',           image: '/portfolio/ba.webp' },
      { id: 'br-7', title: 'YvesPro Audit',       subtitle: 'B2B brand collateral',         image: '/portfolio/yvespro-audit.webp' },
    ],
  },
  design: {
    label: 'Design',
    items: [
      { id: 'ds-1', title: 'Bridal Shower Invite', subtitle: 'Premium event stationery',   image: '/portfolio/bridal-shower.webp' },
      { id: 'ds-2', title: 'Cupcake Menu',          subtitle: 'Menu design',               image: '/portfolio/cupcake-menu.webp' },
      { id: 'ds-3', title: 'DC Posters',            subtitle: 'Print catalogue',           image: '/portfolio/DC pOSTERS CATALOGUE P4.webp' },
      { id: 'ds-4', title: 'Pray More',             subtitle: 'Devotional poster',         image: '/portfolio/PRAY MORE.webp' },
      { id: 'ds-5', title: 'APIH Training',         subtitle: 'Event materials',           image: '/portfolio/apih-training.webp' },
      { id: 'ds-6', title: 'Marketing Pricing',     subtitle: 'Pricing sheet design',      image: '/portfolio/marketing-pricing.webp' },
    ],
  },
  marketing: {
    label: 'Marketing',
    items: [
      { id: 'mk-1', title: 'Infinity Electronics',  subtitle: 'Product launch campaign',  image: '/portfolio/infinity-electronics.webp' },
      { id: 'mk-2', title: 'DC Monday',             subtitle: 'Weekly social series',     image: '/portfolio/dc-monday-1.webp' },
      { id: 'mk-3', title: 'DC Martyrs Day',        subtitle: 'Tribute campaign',         image: '/portfolio/dc-martyrs-day.webp' },
      { id: 'mk-4', title: 'Monday Motivation',     subtitle: 'Brand voice series',       image: '/portfolio/dc-monday-add.webp' },
      { id: 'mk-5', title: 'DC Wednesday',          subtitle: 'Mid-week engagement',      image: '/portfolio/dc wenesdaay add may 2.webp' },
    ],
  },
}

const TAB_KEYS = ['branding', 'design', 'marketing']
const INITIAL_SHOW = 3

/** Image Card */



function ImageCard({ item, onClick, index, large = false }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button" tabIndex={0} aria-label={`View ${item.title}`}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onClick(item) }}
      style={{
        position: 'relative',
        borderRadius: large ? '20px' : '14px',
        overflow: 'hidden',
        cursor: 'pointer',
        aspectRatio: large ? '16/9' : '4/3',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        boxShadow: hovered ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
        transition: 'box-shadow 0.28s ease',
      }}
    >
      <img
        src={item.image} alt={item.title}
        loading="lazy" decoding="async"
        style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          transform: hovered ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)',
        opacity: hovered ? 1 : 0.7,
        transition: 'opacity 0.28s ease',
      }} />
      <div style={{
        position: 'absolute', bottom: large ? '1.25rem' : '0.85rem',
        left: large ? '1.25rem' : '0.85rem',
        right: large ? '1.25rem' : '0.85rem',
      }}>
        <p style={{
          fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)',
          fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em',
          margin: '0 0 0.2rem',
        }}>
          {item.subtitle}
        </p>
        <h3 style={{
          fontSize: large ? 'clamp(1rem, 2.5vw, 1.35rem)' : '0.88rem',
          fontWeight: 700, color: '#fff', margin: 0, lineHeight: 1.2,
          letterSpacing: '-0.01em',
        }}>
          {item.title}
        </h3>
      </div>
    </motion.div>
  )
}

/** Main Component */



export default function PortfolioPreview() {
  const [activeTab, setActiveTab] = useState(null)   // null = no category chosen yet
  const [expanded, setExpanded]   = useState(false)  // show all vs first 3
  const [selected, setSelected]   = useState(null)

  const handleTabClick = (key) => {
    if (activeTab === key) return
    setActiveTab(key)
    setExpanded(false)
  }

  const cat = activeTab ? CATEGORIES[activeTab] : null
  const visibleItems = cat
    ? (expanded ? cat.items : cat.items.slice(0, INITIAL_SHOW))
    : []
  const hasMore = cat && !expanded && cat.items.length > INITIAL_SHOW

  return (
    <section style={{
      padding: 'clamp(5rem, 10vw, 8rem) clamp(1rem, 5vw, 2rem)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <span style={{
            fontSize: '0.72rem', color: 'var(--accent)', letterSpacing: '0.16em',
            textTransform: 'uppercase', fontWeight: 700,
            display: 'block', marginBottom: '0.9rem',
          }}>
            Our Work
          </span>
          <h2 style={{
            fontSize: 'clamp(1.9rem, 4.5vw, 3rem)', fontWeight: 900,
            letterSpacing: '-0.04em', color: 'var(--text-primary)',
            lineHeight: 1.05, margin: '0 0 1rem',
            maxWidth: '680px',
          }}>
            A Portfolio of Services<br />Provided to Businesses
          </h2>
          <p style={{
            color: 'var(--text-secondary)', fontSize: '0.92rem',
            lineHeight: 1.7, maxWidth: '480px', margin: 0,
          }}>
            Choose a category to explore our work  branding, design, and marketing crafted for businesses.
          </p>
        </motion.div>

        {/* Category cards (Branding / Design / Marketing) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 'clamp(0.75rem, 2vw, 1.2rem)',
            marginBottom: activeTab ? 'clamp(2rem, 4vw, 3rem)' : '0',
          }}
        >
          {TAB_KEYS.map((key, i) => {
            const catKey = key
            const item = CATEGORIES[catKey]?.items?.[0]
            if (!item) return null

            const active = activeTab === catKey

            return (
              <motion.button
                key={catKey}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.12 + i * 0.07 }}
                onClick={() => handleTabClick(catKey)}
                aria-pressed={active}
                aria-label={`Show ${CATEGORIES[catKey].label} work`}
                style={{
                  padding: 0,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  width: '100%',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                    boxShadow: active ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
                    transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                    aspectRatio: '4/3',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0px) scale(1)'
                  }}
                >
                  <img
                    src={item.image}
                    alt={CATEGORIES[catKey].label}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transform: 'scale(1)',
                      transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'scale(1.08)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'scale(1)'
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 52%, rgba(0,0,0,0) 100%)',
                      transition: 'opacity 0.25s ease',
                      opacity: active ? 0.95 : 0.7,
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'flex-end',
                      padding: '1.1rem',
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontSize: '1.05rem',
                          fontWeight: 850,
                          margin: '0.35rem 0 0',
                          color: '#ffffff',
                          mixBlendMode: 'normal',
                          lineHeight: 1.1,
                        }}
                      >
                        View {CATEGORIES[catKey].label}
                      </h3>
                    </div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </motion.div>

        <style>{`
          @media (max-width: 900px) {
            /* keep 3 cards on one line on desktop, stack on smaller screens */
            /* 2 columns still looks good for tablets */
            div[style*="gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'"] {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            }
          }
          @media (max-width: 640px) {
            div[style*="gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>


        <AnimatePresence mode="wait">
          {activeTab && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ marginBottom: '1rem' }}>
                <ImageCard
                  item={visibleItems[0]}
                  onClick={setSelected}
                  index={0}
                  large
                />
              </div>

              {visibleItems.length > 1 && (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: '0.85rem',
                  marginBottom: '1rem',
                }}>
                  {visibleItems.slice(1).map((item, i) => (
                    <ImageCard
                      key={item.id}
                      item={item}
                      onClick={setSelected}
                      index={i + 1}
                    />
                  ))}
                </div>
              )}

              <AnimatePresence>
                {hasMore && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      paddingTop: '1.5rem',
                      borderTop: '1px solid var(--border)',
                      marginTop: '0.5rem',
                    }}
                  >
                    <button
                      onClick={() => setExpanded(true)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                        padding: '0.6rem 1.4rem',
                        borderRadius: '999px',
                        border: '1px solid var(--border)',
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        fontSize: '0.85rem', fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = 'var(--bg-card)'
                        e.currentTarget.style.borderColor = 'var(--text-primary)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.borderColor = 'var(--border)'
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12l7 7 7-7"/>
                      </svg>
                      Scroll for more ({cat.items.length - INITIAL_SHOW} more)
                    </button>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Showing {INITIAL_SHOW} of {cat.items.length}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingTop: 'clamp(1.5rem, 3vw, 2rem)',
                marginTop: hasMore ? '0' : '0.5rem',
                borderTop: hasMore ? 'none' : '1px solid var(--border)',
              }}>
                <p style={{
                  fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0,
                }}>
                  This is just a preview — the full collection has more.
                </p>
                <Link
                  to={`/portfolio?cat=${activeTab}`}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                    padding: '0.6rem 1.4rem',
                    borderRadius: '999px',
                    background: 'var(--text-primary)',
                    color: 'var(--bg)',
                    fontWeight: 700, fontSize: '0.85rem',
                    textDecoration: 'none',
                    transition: 'opacity 0.2s ease',
                    letterSpacing: '0.01em',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  View Full Collection
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <ImageModal
        project={selected}
        isOpen={!!selected}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
