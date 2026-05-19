import { useEffect } from 'react'
import Portfolio from '../components/Portfolio'

export default function PortfolioPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return <Portfolio />
}
