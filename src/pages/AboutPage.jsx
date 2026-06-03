import { useEffect } from 'react'
import AboutStory from '../components/AboutStory'
import OurValues from '../components/OurValues'
import Services from '../components/Services'
import PortfolioPreview from '../components/PortfolioPreview'

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <AboutStory />
      <Services />
      <OurValues />
      <PortfolioPreview />
    </>
  )
}
