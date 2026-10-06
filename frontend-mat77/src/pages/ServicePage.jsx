import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useSite } from '@/context/SiteData.jsx'
import { serviceExtras } from '@/lib/pageCopy.js'
import ServiceDetail from '@/components/page/ServiceDetail.jsx'
import PageLoader from '@/components/PageLoader.jsx'

export default function ServicePage() {
  const { slug } = useParams()
  const { loading, error, reload, services, goToContact } = useSite()
  const service = services.find((item) => item.slug === slug)
  const others = services.filter((item) => item.slug !== slug).slice(0, 6)
  const highlights = String(service?.highlights || '')
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean)
  const extra = serviceExtras[service?.slug] || null

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (loading) return <PageLoader />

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

  if (!service) return <Navigate to="/services" replace />

  return (
    <ServiceDetail
      wingLabel="Wing North South"
      title={service.headline || service.name}
      icon={service.icon}
      imageUrl={service.imageUrl}
      body={service.body || service.description}
      extra={extra}
      highlights={highlights}
      photoset="north"
      slug={service.slug}
      onContact={() => goToContact(service.name)}
      related={others.map((item) => ({
        key: item.slug,
        name: item.name,
        description: item.description,
        slug: item.slug,
        icon: item.icon,
      }))}
      relatedTo={(item) => `/services/${item.slug}`}
      crumbs={
        <nav className="flex flex-wrap items-center gap-2 text-xs tracking-widest uppercase text-white/40 mb-10">
          <Link to="/" className="hover:text-white no-underline">Home</Link>
          <ChevronRight size={12} />
          <Link to="/services" className="hover:text-white no-underline">Services</Link>
          <ChevronRight size={12} />
          <Link to="/services/north-south" className="hover:text-white no-underline">Wing North South</Link>
          <ChevronRight size={12} />
          <span className="text-[#a8d5a2]">{service.name}</span>
        </nav>
      }
    />
  )
}
