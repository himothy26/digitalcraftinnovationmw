import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../translations'

export default function Footer() {
  const { language } = useLanguage()
  const t = translations[language].footer

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}
    >

        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {t.copyrightPrefix.replace('{year}', String(new Date().getFullYear()))}
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.tagline}</span>
    </footer>

  )
}

