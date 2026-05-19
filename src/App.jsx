import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider } from './contexts/LanguageContext'
import ErrorBoundary from './components/ErrorBoundary'
import BackgroundLayer from './components/BackgroundLayer'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SkipLink from './components/SkipLink'
import CustomCursor from './components/CustomCursor'
import ThemeSwitcherEnhanced from './components/ThemeSwitcherEnhanced'
import FloatingIcons from './components/FloatingIcons'
import HeroPage from './pages/HeroPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <BrowserRouter>
            <SkipLink />
            <CustomCursor />
            <ThemeSwitcherEnhanced />
            <FloatingIcons />
            <BackgroundLayer />
            <Navbar />
            <main id="main-content">
              <Routes>
                <Route path="/" element={<HeroPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </BrowserRouter>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
