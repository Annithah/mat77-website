import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSection } from '@/lib/scroll.js'
import Home from '@/pages/Home.jsx'
import About from '@/pages/About.jsx'
import Services from '@/pages/Services.jsx'
import Partners from '@/pages/Partners.jsx'
import Contact from '@/pages/Contact.jsx'

export default function SitePage() {
  const location = useLocation()

  useEffect(() => {
    const id = location.state?.section || String(location.hash || '').replace('#', '')
    if (!id) return undefined
    const timer = window.setTimeout(() => scrollToSection(id), 60)
    return () => window.clearTimeout(timer)
  }, [location.state, location.hash])

  return (
    <>
      <Home />
      <About />
      <Services />
      <Partners />
      <Contact />
    </>
  )
}
