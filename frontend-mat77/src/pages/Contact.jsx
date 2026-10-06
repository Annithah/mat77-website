import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { paragraphsFrom } from '@/lib/paragraphs.js'
import { officeCountry } from '@/lib/utils.js'
import { useSite } from '@/context/SiteData.jsx'

export default function Contact() {
  const { pages, offices, settings, goToContact } = useSite()
  const page = pages.contact || {}
  const email = settings.email || 'hello@mat77.com'

  return (
    <section id="contact" className="min-h-screen bg-[#030f07] scroll-mt-20">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }}>
            <span className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4 block">{page.eyebrow || 'Start a conversation'}</span>
            <h2 className="text-[clamp(2rem,4.4vw,3.6rem)] font-black text-white leading-[1.08] tracking-[-0.03em] mb-8" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
              {page.headline && page.headline !== 'Offices & Contacts' ? page.headline.replace('|', ' ') : "Let's Talk"}
            </h2>
            <div className="max-w-md mb-10 space-y-4">
              {paragraphsFrom(page.body || 'Call an office, write to us once, or open the contact form if you want to send a brief.').map((text) => (
                <p key={text.slice(0, 32)} className="text-white/55 text-lg leading-relaxed">{text}</p>
              ))}
            </div>
            <div className="space-y-5">
              {offices.map((office) => (
                <div key={office.country}>
                  <p className="text-white text-sm tracking-wide">{officeCountry(office)}</p>
                  <a href={`tel:${office.phone}`} className="text-[#a8d5a2] text-sm font-mono">{office.phone}</a>
                </div>
              ))}
            </div>
            <a href={`mailto:${email}`} className="mt-8 inline-flex items-center gap-3 text-[#a8d5a2] text-sm tracking-wide">
              <Mail size={16} />
              {email}
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} viewport={{ once: true }}>
            <div className="border border-white/8 p-10 bg-[#071a0e]">
              <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-4">Contact form</p>
              <h3 className="text-white text-2xl font-black mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                Send a written brief
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-8">
                The form lives on the Contact page so you can name the service, the timeline, and who should reply. Use it when you are ready to write more than a phone call.
              </p>
              <button
                type="button"
                onClick={() => goToContact()}
                className="group inline-flex items-center gap-3 bg-[#1a5c2a] hover:bg-[#22782f] text-white px-7 py-3.5 text-xs font-semibold tracking-widest uppercase"
              >
                Open the contact form
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
