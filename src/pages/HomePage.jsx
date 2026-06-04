import { useEffect } from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import OurValues from '../components/OurValues'
import PortfolioPreview from '../components/PortfolioPreview'
import TestimonialsSection from '../components/TestimonialsSection'

export default function HomePage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <Hero />
      <About />
      <Services />
      <OurValues />
      <PortfolioPreview />
      <TestimonialsSection />
    </>
  )
}
