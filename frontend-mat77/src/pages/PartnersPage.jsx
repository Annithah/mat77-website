import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PageCta, PageHero } from '@/components/page/PageChrome.jsx'
import { useSite } from '@/context/SiteData.jsx'
import { partnersCopy } from '@/lib/pageCopy.js'
import { paragraphsFrom } from '@/lib/paragraphs.js'
import sanlamAllianzLogo from '@/assets/sanlam.png'
import bizicomGroupLogo from '@/assets/biz.png'
import enovetaLogo from '@/assets/enoveta.png'

function partnerLogo(name, logoUrl) {
  if (logoUrl) return logoUrl
  const lower = name.toLowerCase()
  if (lower.includes('sanlam')) return sanlamAllianzLogo
  if (lower.includes('bizicom')) return bizicomGroupLogo
  if (lower.includes('enoveta')) return enovetaLogo
  return null
}

function partnerProfile(name) {
  const lower = name.toLowerCase()
  if (lower.includes('sanlam')) return partnersCopy.profiles.sanlam
  if (lower.includes('bizicom')) return partnersCopy.profiles.bizicom
  if (lower.includes('enoveta')) return partnersCopy.profiles.enoveta
  return {
    focus: 'Delivery partner',
    body: 'We collaborate on programmes where a second specialist team makes the work stronger for the client.',
  }
}

export default function PartnersPage() {
  const { pages, partners, goToContact } = useSite()
  const page = pages.partners || {}
  const intro = paragraphsFrom(page.body)

  return (
    <article>
      <PageHero
        eyebrow={page.eyebrow || 'Who we work with'}
        headline={page.headline}
        fallbackHeadline="Our|Partners"
        body={(intro.length ? intro : partnersCopy.intro).join('\n\n')}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Partners' },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-8">
        <div className="max-w-3xl space-y-4 mb-16">
          {partnersCopy.intro.map((text) => (
            <p key={text.slice(0, 32)} className="text-white/55 text-base leading-relaxed">
              {text}
            </p>
          ))}
        </div>

        <div className="space-y-6">
          {partners.map((partner, index) => {
            const logo = partnerLogo(partner.name, partner.logoUrl)
            const profile = partnerProfile(partner.name)
            return (
              <motion.article
                key={partner.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="grid lg:grid-cols-[0.35fr_1fr] gap-8 border border-white/10 p-8 md:p-12 items-center"
              >
                <div className="h-24 flex items-center justify-center bg-[#071a0e] px-6">
                  {logo ? (
                    <img src={logo} alt={`${partner.name} logo`} className="max-h-16 max-w-full object-contain" />
                  ) : (
                    <span className="text-[#a8d5a2] text-3xl font-black">{partner.name[0]}</span>
                  )}
                </div>
                <div>
                  <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-2">{profile.focus}</p>
                  <h2
                    className="text-white text-2xl font-black mb-4"
                    style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
                  >
                    {partner.name}
                  </h2>
                  <p className="text-white/55 text-sm md:text-base leading-relaxed mb-6">{profile.body}</p>
                  {partner.websiteUrl ? (
                    <a
                      href={partner.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#6ab87a] hover:text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase"
                    >
                      Visit website
                      <ArrowRight size={14} />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#071a0e] py-20 mt-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">How a partnership starts</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-12 max-w-2xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            Trust over a long directory
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {partnersCopy.how.map((item) => (
              <div key={item.title} className="border border-white/10 p-8">
                <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  {item.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="max-w-3xl">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">For organisations that want to join</p>
          <h2
            className="text-white text-3xl font-black mb-4"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            Write with a real piece of work
          </h2>
          <p className="text-white/50 leading-relaxed">
            Tell us what you deliver, where you sit, and the kind of MAT77 client you could serve with us. We reply with how a partnership usually starts, or with a plain no if the fit is not there.
          </p>
        </div>
      </section>

      <PageCta
        title="Propose a partnership."
        body="A short note is enough. We will tell you the next step, or why we are not opening a new relationship right now."
        actionLabel="Contact MAT77"
        onAction={() => goToContact('Partnership')}
      />
    </article>
  )
}
