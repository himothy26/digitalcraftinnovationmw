import { useEffect } from 'react'
import Hero from '../components/Hero'

export default function HeroPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return <Hero />
}
