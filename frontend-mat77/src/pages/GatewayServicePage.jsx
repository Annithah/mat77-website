import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { slugify } from '@/lib/paragraphs.js'
import { useSite } from '@/context/SiteData.jsx'
import { gatewayExtras } from '@/lib/pageCopy.js'
import ServiceDetail from '@/components/page/ServiceDetail.jsx'
import PageLoader from '@/components/PageLoader.jsx'

export default function GatewayServicePage() {
  const { slug } = useParams()
  const { loading, error, reload, gateway, goToContact } = useSite()
  const items = gateway.support || []
  const service = items.find((item) => slugify(item.title) === slug)
  const others = items.filter((item) => slugify(item.title) !== slug).slice(0, 6)
  const extra = gatewayExtras[slug] || null
  const highlights = Array.isArray(service?.highlights)
    ? service.highlights
    : String(service?.highlights || '')
        .split('|')
        .map((item) => item.trim())
        .filter(Boolean)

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

  if (!service) return <Navigate to="/services/south-north" replace />

  return (
    <ServiceDetail
      wingLabel="Wing South North"
      title={service.title}
      icon={service.icon}
      imageUrl={service.imageUrl}
      body={service.description}
      extra={extra}
      highlights={highlights}
      photoset="south"
      slug={slug}
      onContact={() => goToContact(service.title)}
      related={others.map((item) => ({
        key: item.title,
        name: item.title,
        description: item.description,
        slug: slugify(item.title),
        icon: item.icon,
      }))}
      relatedTo={(item) => `/services/south-north/${item.slug}`}
      crumbs={
        <nav className="flex flex-wrap items-center gap-2 text-xs tracking-widest uppercase text-white/40 mb-10">
          <Link to="/" className="hover:text-white no-underline">Home</Link>
          <ChevronRight size={12} />
          <Link to="/services" className="hover:text-white no-underline">Services</Link>
          <ChevronRight size={12} />
          <Link to="/services/south-north" className="hover:text-white no-underline">Wing South North</Link>
          <ChevronRight size={12} />
          <span className="text-[#a8d5a2]">{service.title}</span>
        </nav>
      }
    />
  )
}
