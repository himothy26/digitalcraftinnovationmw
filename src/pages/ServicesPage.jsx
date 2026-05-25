import { useEffect } from 'react'
import Services from '../components/Services'

export default function ServicesPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return <Services />
}
