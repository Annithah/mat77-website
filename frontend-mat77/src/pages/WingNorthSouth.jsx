import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { PageCta } from '@/components/page/PageChrome.jsx'
import { PageIntro, ServiceCard } from '@/components/services/ServiceCards.jsx'
import { useSite } from '@/context/SiteData.jsx'
import { northSouthCopy } from '@/lib/pageCopy.js'
import { ServiceIcon } from '@/lib/icons.jsx'

export default function WingNorthSouth() {
  const { pages, services, goToContact } = useSite()
  const page = pages['north-south'] || {}

  return (
    <section id="services" className="min-h-screen bg-[#030f07] scroll-mt-20">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <nav className="flex flex-wrap items-center gap-2 text-xs tracking-widest uppercase text-white/40 mb-10">
          <Link to="/" className="hover:text-white no-underline">Home</Link>
          <ChevronRight size={12} />
          <Link to="/services" className="hover:text-white no-underline">Services</Link>
          <ChevronRight size={12} />
          <span className="text-[#a8d5a2]">Wing North South</span>
        </nav>

        <PageIntro
          eyebrow={page.eyebrow || 'For organisations'}
          headline={page.headline}
          fallbackHeadline="Wing North|South"
          body={page.body}
          fallbackBody="These services are for companies, public bodies and programmes. Open a card to read what we do, who it is for, and how to begin."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug || service.name}
              to={`/services/${service.slug}`}
              name={service.name}
              description={service.description}
              highlights={service.highlights}
              icon={service.icon}
              imageUrl={service.imageUrl}
              index={index}
            />
          ))}
        </div>
      </div>

      <div className="bg-[#071a0e] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Who this wing is for</p>
            <h2 className="text-white text-3xl font-black mb-6" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
              Organisations that need a path they can staff
            </h2>
            <ul className="space-y-4">
              {northSouthCopy.who.map((item) => (
                <li key={item} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                  <span className="text-[#6ab87a] mt-0.5 shrink-0">
                    <ServiceIcon name="check" size={16} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            {northSouthCopy.deliver.map((item) => (
              <div key={item.title} className="border border-white/10 p-6 flex gap-4 items-start">
                <span className="text-[#a8d5a2] mt-0.5">
                  <ServiceIcon name={item.icon} size={20} />
                </span>
                <div>
                  <h3 className="text-white font-bold mb-2" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>{item.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PageCta
        title="If you already know the service, open it. If not, write to us."
        body="Start with Consultancy if the problem is still being named. We will tell you which page to read next."
        onAction={() => goToContact('Consultancy')}
      />
    </section>
  )
}
