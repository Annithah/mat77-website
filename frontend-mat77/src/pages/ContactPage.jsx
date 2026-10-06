import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/page/PageChrome.jsx'
import { sendInquiry } from '@/lib/api.js'
import { contactCopy } from '@/lib/pageCopy.js'
import { useSite } from '@/context/SiteData.jsx'
import { ListBullet } from '@/lib/icons.jsx'
import { officeCountry } from '@/lib/utils.js'

export default function ContactPage() {
  const { pages, services, gateway, preferredInterest, offices, settings } = useSite()
  const interestOptions = [
    ...services.map((service) => ({ value: service.name, label: `North South · ${service.name}` })),
    ...(gateway.support || []).map((item) => ({ value: item.title, label: `South North · ${item.title}` })),
    { value: 'Partnership', label: 'Partnership' },
    { value: 'General inquiry', label: 'General inquiry' },
  ]
  const page = pages.contact || {}
  const [form, setForm] = useState({ name: '', email: '', organisation: '', interest: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    if (preferredInterest) setForm((current) => ({ ...current, interest: preferredInterest }))
  }, [preferredInterest])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setFeedback(null)
    try {
      const result = await sendInquiry({
        name: form.name,
        email: form.email,
        organisation: form.organisation,
        interest: form.interest || 'General inquiry',
        message: form.message,
        source: 'website',
      })
      setForm({ name: '', email: '', organisation: '', interest: '', message: '' })
      setFeedback({ type: 'success', text: result?.message || 'Thank you. We will get back to you shortly.' })
    } catch (error) {
      setFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : 'Unable to send your message right now.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <article>
      <PageHero
        eyebrow={page.eyebrow || 'Start a conversation'}
        headline={page.headline && page.headline !== 'Offices & Contacts' ? page.headline : "Let's|Talk"}
        fallbackHeadline="Let's|Talk"
        body={page.body}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-12">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactCopy.expect.map((item) => (
            <div key={item.title} className="border border-white/10 p-8">
              <h2 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                {item.title}
              </h2>
              <p className="text-white/45 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">Offices</p>
            <h2
              className="text-white text-3xl font-black mb-8"
              style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
            >
              Call, write, or send the form
            </h2>
            <div className="space-y-6 mb-10">
              {offices.map((office) => (
                <div key={office.country} className="border-l border-[#6ab87a] pl-5">
                  <p className="text-white text-sm tracking-wide">{officeCountry(office)}</p>
                  <a href={`tel:${office.phone}`} className="text-[#a8d5a2] text-sm font-mono block mt-1">
                    {office.phone}
                  </a>
                </div>
              ))}
              <a href={`mailto:${settings.email || 'hello@mat77.com'}`} className="inline-block text-[#a8d5a2] text-sm">
                {settings.email || 'hello@mat77.com'}
              </a>
            </div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-4">What to include</p>
            <ul className="space-y-3">
              {contactCopy.include.map((item) => (
                <li key={item} className="flex gap-3 text-white/55 text-sm leading-relaxed">
                  <ListBullet />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="border border-white/8 p-8 md:p-10 bg-[#071a0e]">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="page-contact-name" className="block text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                      Name *
                    </label>
                    <input
                      id="page-contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
                      className="w-full bg-transparent border border-white/10 focus:border-[#2d7a3a] text-white px-4 py-3.5 text-sm outline-none"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="page-contact-email" className="block text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                      Email *
                    </label>
                    <input
                      id="page-contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))}
                      className="w-full bg-transparent border border-white/10 focus:border-[#2d7a3a] text-white px-4 py-3.5 text-sm outline-none"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="page-contact-org" className="block text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                    Organisation
                  </label>
                  <input
                    id="page-contact-org"
                    type="text"
                    value={form.organisation}
                    onChange={(e) => setForm((current) => ({ ...current, organisation: e.target.value }))}
                    className="w-full bg-transparent border border-white/10 focus:border-[#2d7a3a] text-white px-4 py-3.5 text-sm outline-none"
                    placeholder="Company, school or family name"
                  />
                </div>
                <div>
                  <label htmlFor="page-contact-interest" className="block text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                    Service interest
                  </label>
                  <select
                    id="page-contact-interest"
                    value={form.interest}
                    onChange={(e) => setForm((current) => ({ ...current, interest: e.target.value }))}
                    className="w-full bg-[#071a0e] border border-white/10 focus:border-[#2d7a3a] text-white/70 px-4 py-3.5 text-sm outline-none"
                  >
                    <option value="">What can we help you with?</option>
                    {interestOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="page-contact-message" className="block text-white/40 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                    Message *
                  </label>
                  <textarea
                    id="page-contact-message"
                    rows={6}
                    required
                    value={form.message}
                    onChange={(e) => setForm((current) => ({ ...current, message: e.target.value }))}
                    className="w-full bg-transparent border border-white/10 focus:border-[#2d7a3a] text-white px-4 py-3.5 text-sm outline-none resize-none"
                    placeholder="Share a short summary of what you need, the timeline, and any budget range you can share."
                  />
                </div>
                {feedback && (
                  <p className={`text-sm ${feedback.type === 'success' ? 'text-[#a8d5a2]' : 'text-red-300'}`} role="status">
                    {feedback.text}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#1a5c2a] hover:bg-[#22782f] disabled:opacity-60 text-white py-4 text-sm font-semibold tracking-widest uppercase flex items-center justify-center gap-3 group"
                >
                  {submitting ? 'Sending...' : 'Send message'}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </article>
  )
}
