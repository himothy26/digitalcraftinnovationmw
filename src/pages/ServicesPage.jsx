import { useEffect } from 'react'
import About from '../components/About'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'

export default function ServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <About />
      <Services />
      <Portfolio />
    </>
  )
}
