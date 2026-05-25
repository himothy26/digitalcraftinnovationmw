import { useEffect } from 'react'
import Pricing from '../components/Pricing'

export default function PricingPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return <Pricing />
}
