import { useEffect } from 'react'
import AboutStory from '../components/AboutStory'
import OurValues from '../components/OurValues'
import Services from '../components/Services'

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <AboutStory />
      <Services />
      <OurValues />
    </>
  )
}
