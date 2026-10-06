import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { SiteDataProvider, useSite } from '@/context/SiteData.jsx'
import { ThemeProvider } from '@/context/Theme.jsx'
import PublicLayout from '@/components/layout/PublicLayout.jsx'
import PageLoader from '@/components/PageLoader.jsx'
import SitePage from '@/pages/SitePage.jsx'
import AboutPage from '@/pages/AboutPage.jsx'
import ServicesLanding from '@/pages/ServicesLanding.jsx'
import WingNorthSouth from '@/pages/WingNorthSouth.jsx'
import WingSouthNorth from '@/pages/WingSouthNorth.jsx'
import ServicePage from '@/pages/ServicePage.jsx'
import GatewayServicePage from '@/pages/GatewayServicePage.jsx'
import PartnersPage from '@/pages/PartnersPage.jsx'
import ContactPage from '@/pages/ContactPage.jsx'
import NotFound from '@/pages/NotFound.jsx'
import './App.css'

function Page({ children }) {
  const { loading, error, reload } = useSite()
  const location = useLocation()

  useEffect(() => {
    if (location.state?.section || location.hash) return
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash, location.state])

  if (loading) {
    return <PageLoader />
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#030f07] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-red-300">{error}</p>
        <button type="button" onClick={reload} className="px-5 py-2.5 bg-[#1a5c2a] text-white text-sm tracking-wide">
          Try again
        </button>
      </div>
    )
  }

  return <PublicLayout>{children}</PublicLayout>
}

function PublicApp() {
  return (
    <SiteDataProvider>
      <Routes>
        <Route path="/" element={<Page><SitePage /></Page>} />
        <Route path="/about" element={<Page><AboutPage /></Page>} />
        <Route path="/services" element={<Page><ServicesLanding /></Page>} />
        <Route path="/services/north-south" element={<Page><WingNorthSouth /></Page>} />
        <Route path="/services/south-north" element={<Page><WingSouthNorth /></Page>} />
        <Route path="/services/south-north/:slug" element={<Page><GatewayServicePage /></Page>} />
        <Route path="/services/:slug" element={<Page><ServicePage /></Page>} />
        <Route path="/gateway" element={<Navigate to="/services/south-north" replace />} />
        <Route path="/partners" element={<Page><PartnersPage /></Page>} />
        <Route path="/contact" element={<Page><ContactPage /></Page>} />
        <Route path="*" element={<Page><NotFound /></Page>} />
      </Routes>
    </SiteDataProvider>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <PublicApp />
      </BrowserRouter>
    </ThemeProvider>
  )
}
