import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import { useEffect } from 'react'

export default function Home() {
  // keep page behavior consistent with previous scroll layout
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Services />
    </>
  )
}

