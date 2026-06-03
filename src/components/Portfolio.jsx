import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import ScrollReveal from './ScrollReveal'
import useAppStore from '../store/useAppStore'
import { translations } from '../translations'
import ImageModal from './ImageModal'

const GRADIENT_PALETTE = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
]

function getGradient(id) {
  return GRADIENT_PALETTE[id % GRADIENT_PALETTE.length]
}

const projects = [
  { id:1,  title:'Bridal Shower Invitation',          subtitle:'Event Stationery Design',       shortText:'Custom invitation design with a pink, nude and white theme.',       category:'design',    image:'/portfolio/bridal-shower.webp' },
  { id:2,  title:"Martyr's Day Social Post",           subtitle:'Digital Craft Innovations',      shortText:'Respectful tribute with bold typography and clean layout.',          category:'design',    image:'/portfolio/dc-martyrs-day.webp' },
  { id:3,  title:'Monday Motivation Branding',        subtitle:'Social Media Graphics',          shortText:'Weekly quote graphics building a consistent brand voice.',           category:'branding',  image:'/portfolio/dc-monday-add.webp' },
  { id:4,  title:'YvesPro Consult Audit Flyer',       subtitle:'Business Automation',            shortText:'Procurement and supply chain audit flyer for YvesPro Consult.',      category:'design',    image:'/portfolio/yvespro-audit.webp' },
  { id:5,  title:'Infinity Electronics Product Ad',   subtitle:'Product Development',            shortText:'Samsung Ultra promotion with bold pricing and product highlights.',   category:'marketing', image:'/portfolio/infinity-electronics.webp' },
  { id:6,  title:'Infinity Glasses Campaign',         subtitle:'Infinity Eyewear',               shortText:'Stylish eyewear promotional campaign with clean product photography and modern typography.', category:'marketing', image:'/portfolio/infinity-glasses.webp' },
  { id:7,  title:'Cupcake Menu Sensational Bites',    subtitle:'Product Marketing',              shortText:'Menu design for cupcakes, bento cakes and sheet cakes.',              category:'marketing', image:'/portfolio/sensational-bites.webp' },
  { id:8,  title:'Perspective Black Malawi Merch',    subtitle:'Brand Identity',                 shortText:'Streetwear brand identity and merchandise for Perspective Malawi.',   category:'branding',  image:'/portfolio/perspective-brand.webp' },
  { id:9,  title:'Provider Inc. Partnership',         subtitle:'Announcement Graphic',           shortText:'Official partnership announcement graphic with clean corporate design.', category:'branding', image:'/portfolio/provider-partner.webp' },
]

const categories = [
  { key:'all',       label:'All Projects' },
  { key:'branding',  label:'Branding' },
  { key:'design',    label:'Design' },
  { key:'marketing', label:'Marketing' },
]

function PortfolioCard({ project, index, onClick }) {
  const [imgError, setImgError] = useState(false)
  const [hovered, setHovered] = useState(false)
  const gradient = getGradient(project.id)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(project)}
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        background: 'var(--bg-card)',
        cursor: 'pointer',
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.18)' : '0 2px 12px rgba(0,0,0,0.06)',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Image area */}
      <div
        style={{
          aspectRatio: '16/10',
          overflow: 'hidden',
          position: 'relative',
          background: imgError ? getGradient(project.id) : '#111',
        }}
      >
        {!imgError && (
          <picture>
            <source
              srcSet={project.image.replace(/\.(jpg|jpeg)$/i, '.webp')}
              type="image/webp"
            />
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transform: hovered ? 'scale(1.08)' : 'scale(1)',
                transition: 'transform 0.5s ease',
              }}
            />
          </picture>
        )}
        {imgError && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: getGradient(project.id),
          }}>
            <span style={{
              color: '#fff', fontWeight: 700,
              fontSize: 'clamp(0.85rem, 2vw, 1rem)',
              textAlign: 'center', padding: '0 1rem',
            }}>
              {project.title}
            </span>
          </div>
        )}

        {/* Subtle bottom gradient for text legibility */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} />

        {/* Category badge */}
        <div style={{
          position: 'absolute', top: '0.9rem', left: '0.9rem',
          padding: '0.35rem 0.8rem', borderRadius: '999px',
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: 'white', fontWeight: 700, fontSize: '0.72rem',
          textTransform: 'uppercase', letterSpacing: '0.07em',
        }}>
          {project.category}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '1.3rem 1.4rem 1.5rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
          {project.title}
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.6rem', letterSpacing: '0.02em' }}>
          {project.subtitle}
        </p>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {project.shortText}
        </p>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const { language } = useAppStore()
  const t = translations[language].projects || {
    label: 'PORTFOLIO',
    title: 'Our Work',
    subtitle: 'Real projects. Real results.',
  }

  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'all' ? projects : projects.filter((p) => p.category === activeCategory)

  return (
    <SectionWrapper id="portfolio">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)' }}>
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{
              fontSize: '0.75rem', color: 'var(--accent)', letterSpacing: '0.14em',
              textTransform: 'uppercase', fontWeight: 700, display: 'block', marginBottom: '0.75rem',
            }}>
              {t.label}
            </span>
            <h2 style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800,
              letterSpacing: '-0.03em', marginBottom: '0.75rem', color: 'var(--text-primary)',
            }}>
              {t.title}
            </h2>
            <p style={{
              color: 'var(--text-secondary)', fontSize: '1.05rem',
              lineHeight: 1.7, maxWidth: '560px', margin: '0 auto',
            }}>
              {t.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter */}
        <ScrollReveal>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {categories.map((cat) => (
              <motion.button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '0.6rem 1.3rem', borderRadius: '999px',
                  border: activeCategory === cat.key ? 'none' : '1px solid var(--border)',
                  background: activeCategory === cat.key ? 'var(--accent)' : 'transparent',
                  color: activeCategory === cat.key ? 'white' : 'var(--text-secondary)',
                  fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(1.25rem, 3vw, 2rem)',
          }}
        >
          {filteredProjects.map((project, index) => (
            <PortfolioCard key={project.id} project={project} index={index} onClick={setSelectedProject} />
          ))}
        </motion.div>
      </div>

      <ImageModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </SectionWrapper>
  )
}

