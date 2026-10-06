import Navigation from '@/components/layout/Navigation.jsx'
import Footer from '@/components/layout/Footer.jsx'
import SiteSeo from '@/components/SiteSeo.jsx'
import MattAssistant from '@/components/MattAssistant.jsx'

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#030f07]">
      <SiteSeo />
      <Navigation />
      <main>{children}</main>
      <Footer />
      <MattAssistant />
    </div>
  )
}
