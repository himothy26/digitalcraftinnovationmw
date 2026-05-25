import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import BackgroundLayer from './components/BackgroundLayer'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SkipLink from './components/SkipLink'
import CustomCursor from './components/CustomCursor'
import ThemeSwitcherEnhanced from './components/ThemeSwitcherEnhanced'
import FloatingIcons from './components/FloatingIcons'
import WhatsAppButton from './components/WhatsAppButton'
import LoadingSpinner from './components/LoadingSpinner'
import PerformanceDashboard from './components/PerformanceDashboard'

const HomePage      = lazy(() => import('./pages/HomePage'))
const AboutPage     = lazy(() => import('./pages/AboutPage'))
const ServicesPage  = lazy(() => import('./pages/ServicesPage'))
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'))
const PricingPage   = lazy(() => import('./pages/PricingPage'))
const ContactPage   = lazy(() => import('./pages/ContactPage'))
const NotFound      = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <SkipLink />
        <CustomCursor />
        <ThemeSwitcherEnhanced />
        <FloatingIcons />
        <WhatsAppButton />
        <BackgroundLayer />
        <Navbar />
        <main id="main-content">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/"          element={<HomePage />}      />
              <Route path="/about"     element={<AboutPage />}     />
              <Route path="/services"  element={<ServicesPage />}  />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/pricing"   element={<PricingPage />}   />
              <Route path="/contact"   element={<ContactPage />}   />
              <Route path="*"          element={<NotFound />}      />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        {import.meta.env.DEV && <PerformanceDashboard />}
      </BrowserRouter>
    </ErrorBoundary>
  )
}
