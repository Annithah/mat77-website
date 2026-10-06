import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { paragraphsFrom } from '@/lib/paragraphs.js'
import { useSite } from '@/context/SiteData.jsx'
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

export default function Partners() {
  const { pages, partners } = useSite()
  const page = pages.partners || {}

  return (
    <section id="partners" className="min-h-screen bg-[#030f07] scroll-mt-20">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-20">
          <span className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4 block">{page.eyebrow || 'Trusted Collaborators'}</span>
          <h2 className="text-[clamp(2rem,4.4vw,3.6rem)] font-black text-white leading-[1.08] tracking-[-0.03em]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
            {page.headline || 'Our Partners'}
          </h2>
          {page.body ? (
            <div className="max-w-2xl mt-5 space-y-4">
              {paragraphsFrom(page.body).map((text) => (
                <p key={text.slice(0, 32)} className="text-white/55 text-lg leading-relaxed">{text}</p>
              ))}
            </div>
          ) : null}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5">
          {partners.map((partner, index) => {
            const logo = partnerLogo(partner.name, partner.logoUrl)
            return (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}
                className="group bg-[#030f07] hover:bg-[#071a0e] p-12 transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center"
              >
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#6ab87a] scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-bottom" />
                <div className="h-20 w-full flex items-center justify-center mb-8">
                  {logo ? (
                    <img src={logo} alt={`${partner.name} logo`} className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-[#a8d5a2] text-2xl font-black">{partner.name[0]}</span>
                  )}
                </div>
                <h2 className="text-white font-bold text-xl mb-8 tracking-wide" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>{partner.name}</h2>
                {partner.websiteUrl && (
                  <a href={partner.websiteUrl} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center gap-2 text-[#6ab87a] hover:text-[#a8d5a2] text-sm font-semibold tracking-widest uppercase transition-colors duration-300">
                    Visit Website
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
