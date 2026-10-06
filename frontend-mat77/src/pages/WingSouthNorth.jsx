import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { PageCta } from '@/components/page/PageChrome.jsx'
import { PageIntro, ServiceCard } from '@/components/services/ServiceCards.jsx'
import { useSite } from '@/context/SiteData.jsx'
import { southNorthCopy } from '@/lib/pageCopy.js'
import CountUpValue from '@/components/CountUpValue.jsx'
import { ServiceIcon, StatIcon } from '@/lib/icons.jsx'
import { firstParagraph, slugify } from '@/lib/paragraphs.js'

export default function WingSouthNorth() {
  const { pages, gateway, stats, goToContact } = useSite()
  const page = pages.gateway || {}

  return (
    <section id="services" className="min-h-screen bg-[#030f07] scroll-mt-20">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <nav className="flex flex-wrap items-center gap-2 text-xs tracking-widest uppercase text-white/40 mb-10">
          <Link to="/" className="hover:text-white no-underline">Home</Link>
          <ChevronRight size={12} />
          <Link to="/services" className="hover:text-white no-underline">Services</Link>
          <ChevronRight size={12} />
          <span className="text-[#a8d5a2]">Wing South North</span>
        </nav>

        <PageIntro
          eyebrow={page.eyebrow || 'For students and professionals'}
          headline={page.headline}
          fallbackHeadline="Wing South|North"
          body={page.body}
          fallbackBody="These services are for students, professionals and families who want to study or move abroad. Open a service to read how that step works."
        />

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-4">Who we help</p>
            <ul className="space-y-3">
              {southNorthCopy.who.map((item) => (
                <li key={item} className="flex gap-3 text-white/55 text-sm leading-relaxed">
                  <span className="text-[#6ab87a] mt-0.5 shrink-0">
                    <ServiceIcon name="check" size={16} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-4">What to bring to the first talk</p>
            <ul className="space-y-3">
              {southNorthCopy.prepare.map((item) => (
                <li key={item} className="flex gap-3 text-white/55 text-sm leading-relaxed">
                  <span className="text-[#6ab87a] mt-0.5 shrink-0">
                    <ServiceIcon name="clipboard" size={16} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {(gateway.support || []).map((service, index) => (
            <ServiceCard
              key={service.title}
              to={`/services/south-north/${slugify(service.title)}`}
              name={service.title}
              description={service.description}
              highlights={service.highlights}
              icon={service.icon}
              imageUrl={service.imageUrl}
              index={index}
            />
          ))}
        </div>
      </div>

      {(gateway.process || []).length > 0 && (
        <div className="py-24 bg-[#071a0e]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16">
              <span className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4 block">How the work runs</span>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black text-white leading-tight tracking-[-0.02em]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                From first meeting<br />to departure
              </h2>
              <p className="text-white/50 text-lg max-w-2xl mt-5 leading-relaxed">
                You always know the next step. We do not leave you to guess what happens after an application goes in, or after an offer arrives.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gateway.process.map((step, index) => (
                <motion.div key={step.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.06 }} viewport={{ once: true }} className="border border-white/8 p-8 hover:border-[#2d7a3a] transition-colors duration-300">
                  <div className="text-[clamp(2.5rem,4vw,3.5rem)] font-black text-[#2d7a3a] leading-none mb-6 tracking-[-0.03em]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                    {step.stepNumber || String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>{step.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{firstParagraph(step.description)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {stats.length > 0 && (
        <div className="py-24 bg-gradient-to-b from-[#040f07] to-[#030f07]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
              <span className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4 block">Our reach</span>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black text-white leading-tight tracking-[-0.02em]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>The MAT77 network</h2>
            </motion.div>
            <div className="grid md:grid-cols-3 divide-x divide-white/10">
              {stats.map((stat, index) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="text-center py-12 px-8">
                  <div className="flex justify-center mb-4">
                    <StatIcon label={stat.label} emoji={stat.emoji} size={28} />
                  </div>
                  <div className="text-[clamp(2.5rem,5vw,4rem)] font-black text-[#a8d5a2] tracking-tight mb-2" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                    <CountUpValue value={stat.value} />
                  </div>
                  <div className="text-white/40 text-sm tracking-[0.2em] uppercase">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {(gateway.why || []).length > 0 && (
        <div className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-16">
              <span className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4 block">Why families choose us</span>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black text-white leading-tight tracking-[-0.02em] max-w-3xl" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                A clearer path<br />to studying abroad
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
              {gateway.why.map((item, index) => (
                <motion.div key={item.title} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.4, delay: index * 0.06 }} viewport={{ once: true }} className="group bg-[#030f07] hover:bg-[#071a0e] p-10 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#6ab87a] scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-bottom" />
                  <div className="text-[#6ab87a] mb-6">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt="" className="h-10 w-10 object-contain" />
                    ) : (
                      <ServiceIcon name={item.icon} size={28} />
                    )}
                  </div>
                  <h3 className="text-white font-bold text-lg tracking-wide" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>{item.title}</h3>
                  {item.description ? <p className="text-white/45 text-sm leading-relaxed mt-3">{firstParagraph(item.description)}</p> : null}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      <PageCta
        title="Start with a short conversation."
        body="Tell us the destination you have in mind, or that you do not have one yet. We will tell you which service to open first."
        onAction={() => goToContact('University Selection')}
      />
    </section>
  )
}
