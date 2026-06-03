import { useEffect } from 'react'
import PortfolioGallery from '../components/PortfolioGallery'

export default function PortfolioPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return <PortfolioGallery />
}
