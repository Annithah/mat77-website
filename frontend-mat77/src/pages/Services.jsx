import { ArrowRight, ChevronLeft } from 'lucide-react'
import { PageIntro, ServiceCard, WingChoiceCard } from '@/components/services/ServiceCards.jsx'
import { useSite } from '@/context/SiteData.jsx'
import CountUpValue from '@/components/CountUpValue.jsx'
import { ListBullet, ServiceIcon, StatIcon } from '@/lib/icons.jsx'
import { firstParagraph, paragraphsFrom, slugify } from '@/lib/paragraphs.js'
import { wingById, wings } from '@/lib/wings.js'

export default function Services() {
  const {
    pages,
    services,
    gateway,
    stats,
    activeWing,
    activeService,
    setActiveWing,
    setActiveService,
    openWing,
    openService,
    goToContact,
  } = useSite()
  const hub = pages.services || {}
  const northPage = pages['north-south'] || {}
  const southPage = pages.gateway || {}
  const wing = wingById(activeWing)

  const northItems = services.map((item) => ({
    slug: item.slug,
    name: item.name,
    description: item.description,
    body: item.body,
    headline: item.headline,
    highlights: item.highlights,
    icon: item.icon,
  }))
  const southItems = (gateway.support || []).map((item) => ({
    slug: slugify(item.title),
    name: item.title,
    description: item.description,
    body: item.description,
    headline: item.title,
    highlights: item.highlights || '',
    icon: item.icon,
  }))
  const items = activeWing === 'south-north' ? southItems : northItems
  const selected = items.find((item) => item.slug === activeService)
  const intro = activeWing === 'south-north' ? southPage : northPage

  return (
    <section id="services" className="min-h-screen bg-[#030f07] scroll-mt-20">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        {!activeWing && (
          <>
            <PageIntro
              eyebrow={hub.eyebrow || 'What we offer'}
              headline={hub.headline}
              fallbackHeadline="Our|Services"
              body={hub.body}
              fallbackBody="MAT77 has two service wings. Choose the one that matches what you need."
            />
            <div className="grid lg:grid-cols-2 gap-6">
              {wings.map((item, index) => (
                <WingChoiceCard key={item.id} wing={item} index={index} onOpen={() => openWing(item.id)} />
              ))}
            </div>
          </>
        )}

        {activeWing && !selected && (
          <>
            <button type="button" onClick={() => { setActiveWing(null); setActiveService(null) }} className="inline-flex items-center gap-2 text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase mb-8">
              <ChevronLeft size={14} />
              All services
            </button>
            <PageIntro
              eyebrow={intro.eyebrow || wing?.audience}
              headline={intro.headline}
              fallbackHeadline={activeWing === 'south-north' ? 'Wing South|North' : 'Wing North|South'}
              body={intro.body}
              fallbackBody={wing?.summary}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
              {items.map((item, index) => (
                <ServiceCard
                  key={item.slug}
                  name={item.name}
                  description={item.description}
                  highlights={item.highlights}
                  icon={item.icon}
                  index={index}
                  onOpen={() => openService(activeWing, item.slug)}
                />
              ))}
            </div>
          </>
        )}

        {selected && (
          <div>
            <button type="button" onClick={() => setActiveService(null)} className="inline-flex items-center gap-2 text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase mb-8">
              <ChevronLeft size={14} />
              {wing?.name || 'Back to services'}
            </button>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">{wing?.name}</p>
            <h2 className="text-[clamp(2rem,4.5vw,3.8rem)] font-black text-white leading-[1.08] tracking-[-0.03em] mb-8 max-w-3xl" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
              {selected.headline || selected.name}
            </h2>
            <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-16 items-start">
              <div className="space-y-5 max-w-2xl">
                {paragraphsFrom(selected.body || selected.description).map((text) => (
                  <p key={text.slice(0, 40)} className="text-white/60 text-base md:text-lg leading-relaxed">{text}</p>
                ))}
                <button
                  type="button"
                  onClick={() => goToContact(selected.name)}
                  className="mt-6 group inline-flex items-center gap-3 bg-[#1a5c2a] hover:bg-[#22782f] text-white px-7 py-3.5 text-xs font-semibold tracking-widest uppercase"
                >
                  Get started
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
              <aside className="border border-white/10 bg-[#071a0e] p-8">
                <div className="text-[#6ab87a] mb-6">
                  <ServiceIcon name={selected.icon} size={28} />
                </div>
                <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-5">What you get</p>
                <ul className="space-y-4">
                  {(String(selected.highlights || '').split('|').map((item) => item.trim()).filter(Boolean).length
                    ? String(selected.highlights).split('|').map((item) => item.trim()).filter(Boolean)
                    : ['Clear next steps', 'A named contact', 'Support through the work']).map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <ListBullet className="mt-2" />
                        <span className="text-white/80 text-sm tracking-wide">{item}</span>
                      </li>
                    ))}
                </ul>
              </aside>
            </div>
          </div>
        )}
      </div>

      {activeWing === 'south-north' && !selected && (
        <>
          {(gateway.process || []).length > 0 && (
            <div className="py-20 bg-[#071a0e]">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">How the work runs</p>
                <h3 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black text-white leading-tight mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  From first meeting to departure
                </h3>
                <p className="text-white/50 text-base max-w-2xl mb-12 leading-relaxed">
                  You always know the next step. We do not leave you to guess what happens after an application goes in.
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gateway.process.map((step, index) => (
                    <div key={step.title} className="border border-white/8 p-8">
                      <div className="text-4xl font-black text-[#2d7a3a] leading-none mb-5" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                        {step.stepNumber || String(index + 1).padStart(2, '0')}
                      </div>
                      <h4 className="text-white font-bold text-xl mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>{step.title}</h4>
                      <p className="text-white/45 text-sm leading-relaxed">{firstParagraph(step.description)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {stats.length > 0 && (
            <div className="py-20">
              <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-3 divide-x divide-white/10">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center py-10 px-8">
                    <div className="flex justify-center mb-4">
                      <StatIcon label={stat.label} emoji={stat.emoji} />
                    </div>
                    <div className="text-[clamp(2.2rem,4vw,3.4rem)] font-black text-[#a8d5a2] tracking-tight mb-2" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                      <CountUpValue value={stat.value} />
                    </div>
                    <div className="text-white/40 text-sm tracking-[0.2em] uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(gateway.why || []).length > 0 && (
            <div className="py-20 border-t border-white/10">
              <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">Why families choose us</p>
                <h3 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black text-white leading-tight mb-12 max-w-3xl" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  A clearer path to studying abroad
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
                  {gateway.why.map((item) => (
                    <div key={item.title} className="bg-[#030f07] p-10">
                      <div className="text-[#6ab87a] mb-6">
                        <ServiceIcon name={item.icon} size={26} />
                      </div>
                      <h4 className="text-white font-bold text-lg tracking-wide" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>{item.title}</h4>
                      {item.description ? <p className="text-white/45 text-sm leading-relaxed mt-3">{firstParagraph(item.description)}</p> : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}
