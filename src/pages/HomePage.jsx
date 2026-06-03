import { useEffect } from 'react'
import Hero from '../components/Hero'
import PortfolioPreview from '../components/PortfolioPreview'
import TestimonialsSection from '../components/TestimonialsSection'

export default function HomePage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <Hero />
      <PortfolioPreview />
      <TestimonialsSection />
    </>
  )
}
