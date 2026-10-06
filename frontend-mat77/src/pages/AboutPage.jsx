import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PageCta, PageHero } from '@/components/page/PageChrome.jsx'
import CountUpValue from '@/components/CountUpValue.jsx'
import { useSite } from '@/context/SiteData.jsx'
import { aboutCopy } from '@/lib/pageCopy.js'
import { aboutDeep, photos } from '@/lib/deepCopy.js'
import { mediaUrl } from '@/lib/mediaUrl.js'
import { firstAndRest, parseJsonSetting, pickList, pickText } from '@/lib/pageBlocks.js'
import { wings } from '@/lib/wings.js'
import { wingPath } from '@/lib/pageRoutes.js'
import Photo from '@/components/Photo.jsx'
import { ListBullet, StatIcon } from '@/lib/icons.jsx'
import { officeCountry } from '@/lib/utils.js'

export default function AboutPage() {
  const { pages, settings, stats, offices, goToContact } = useSite()
  const page = pages.about || {}
  const extra = parseJsonSetting(settings.about_extra, {})
  const split = firstAndRest(page.body, 1)
  const story = split.rest.length ? split.rest : aboutDeep.narrative
  const proof = stats.length
    ? stats.map((item) => ({ label: item.label, value: item.value, emoji: item.emoji }))
    : aboutDeep.proof
  const highlights = String(settings.about_highlights || '').split('|').map((item) => item.trim()).filter(Boolean)
  const model = pickList(extra.model, aboutDeep.model)
  const principles = pickList(extra.principles, aboutCopy.principles)
  const expect = pickList(extra.expect, aboutDeep.expect)
  const faqs = pickList(extra.faqs, aboutDeep.faqs)
  const presence = offices.length
    ? offices.map((item) => ({
        country: officeCountry(item),
        city: item.isLiaison ? 'Liaison desk' : 'Local office',
        note: item.phone,
      }))
    : aboutCopy.presence
  const aboutImage = settings.about_image || page.imageUrl
  const aboutVideo = settings.about_video || page.videoUrl

  return (
    <article>
      <PageHero
        eyebrow={pickText(page.eyebrow, aboutDeep.eyebrow)}
        headline={pickText(page.headline, aboutDeep.headline)}
        fallbackHeadline="How we stay|with the work"
        body={pickText(split.first, aboutDeep.hero)}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'The group' },
        ]}
      />

      <section className="border-y border-white/10 bg-[#071a0e]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {proof.map((item) => (
            <div key={item.label}>
              <div className="mb-3">
                <StatIcon label={item.label} emoji={item.emoji} size={22} />
              </div>
              <p
                className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-black text-[#a8d5a2] leading-none"
                style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
              >
                <CountUpValue value={item.value} />
              </p>
              <p className="text-white/40 text-xs tracking-[0.18em] uppercase mt-3">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div className="space-y-5">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">The group</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            One house, two doors, the same standard
          </h2>
          {story.map((text) => (
            <p key={text.slice(0, 40)} className="text-white/60 text-base md:text-lg leading-relaxed">
              {text}
            </p>
          ))}
          {settings.about_mission ? (
            <p className="text-white/70 text-sm md:text-base leading-relaxed border-l border-[#6ab87a] pl-5">
              {settings.about_mission}
            </p>
          ) : null}
          {highlights.length ? (
            <div className="space-y-3 pt-2">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <ListBullet className="mt-2" />
                  <span className="text-white/80 text-sm font-medium tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <figure>
            {aboutVideo ? (
              <video src={mediaUrl(aboutVideo)} className="w-full h-[280px] md:h-[420px] object-cover" controls />
            ) : (
              <Photo
                src={mediaUrl(aboutImage) || photos.meeting}
                alt="A real working meeting around a table"
                className="w-full h-[280px] md:h-[420px] object-cover"
              />
            )}
            <figcaption className="text-white/35 text-xs mt-3 tracking-wide">
              Work starts in the room, not on a slide.
            </figcaption>
          </figure>
          <figure className="mt-10">
            <Photo
              src={photos.city}
              alt="A city where MAT77 keeps a local office"
              className="w-full h-[280px] md:h-[420px] object-cover"
            />
            <figcaption className="text-white/35 text-xs mt-3 tracking-wide">
              Local offices first. The same standard in every room.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-[#071a0e] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Two wings</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-4 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            Choose the door that matches the work
          </h2>
          <p className="text-white/50 max-w-2xl mb-12 leading-relaxed">
            You can always change your mind after you read a page. The wing is only a way to start in the right place.
          </p>
          <div className="grid lg:grid-cols-2 gap-6">
            {wings.map((wing) => (
              <Link
                key={wing.id}
                to={wingPath(wing.id)}
                className="group block border border-white/10 hover:border-[#2d7a3a] p-10 no-underline transition-colors bg-[#030f07]"
              >
                <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.3em] uppercase mb-4">{wing.audience}</p>
                <h3
                  className="text-white text-2xl font-black mb-4 group-hover:text-[#a8d5a2]"
                  style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
                >
                  {wing.name}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{wing.summary}</p>
                <span className="inline-flex items-center gap-2 text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase">
                  Open this wing
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">How the group runs</p>
        <h2
          className="text-white text-3xl md:text-4xl font-black mb-12 max-w-3xl"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          Three things every brief should receive
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {model.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="border border-white/10 p-8"
            >
              <p className="text-[#2d7a3a] text-3xl font-black mb-5" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="text-white text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                {item.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-20">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">How we work</p>
        <h2
          className="text-white text-3xl md:text-4xl font-black mb-12"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          Four things we will not drop
        </h2>
        <div className="grid md:grid-cols-2 gap-px bg-white/5">
          {principles.map((item) => (
            <div key={item.title} className="bg-[#030f07] p-10">
              <h3 className="text-white text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                {item.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <figure>
            <Photo
              src={photos.landscape}
              alt="East African landscape"
              className="w-full h-[380px] object-cover"
            />
            <figcaption className="text-white/35 text-xs mt-3 tracking-wide">
              Local offices first. A European desk when the work needs that route.
            </figcaption>
          </figure>
          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Where we sit</p>
            <h2
              className="text-white text-3xl md:text-4xl font-black mb-6"
              style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
            >
              East Africa, with a desk in Europe
            </h2>
            <p className="text-white/50 leading-relaxed mb-8">
              A local contact who understands the region, and a route into partners, universities and markets in Europe. That mix is the point of the group.
            </p>
            <div className="space-y-5">
              {presence.map((office) => (
                <div key={office.country} className="flex gap-3">
                  <ListBullet className="mt-2.5" />
                  <div>
                    <p className="text-white font-medium">{office.country}</p>
                    <p className="text-white/45 text-sm">
                      {office.city} · {office.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#071a0e] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">What to expect</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-12 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            A first conversation should already be useful
          </h2>
          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            <figure>
              <Photo
                src={photos.handshake}
                alt="An agreement after a first conversation"
                className="w-full h-[320px] object-cover"
              />
              <figcaption className="text-white/35 text-xs mt-3">
                The first reply comes from someone who can take the work.
              </figcaption>
            </figure>
            <figure>
              <Photo
                src={photos.family}
                alt="A family talking through a decision"
                className="w-full h-[320px] object-cover"
              />
              <figcaption className="text-white/35 text-xs mt-3">
                Boards and families leave with language they can reuse.
              </figcaption>
            </figure>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {expect.map((item) => (
              <div key={item.title} className="border border-white/10 p-8 bg-[#030f07]">
                <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Questions we hear first</p>
        <h2
          className="text-white text-3xl md:text-4xl font-black mb-12"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          Plain answers
        </h2>
        <div className="max-w-3xl space-y-8">
          {faqs.map((item) => (
            <div key={item.q} className="border-b border-white/10 pb-8">
              <h3 className="text-white text-lg font-semibold mb-3">{item.q}</h3>
              <p className="text-white/55 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <PageCta
        title="If you already know what you need, write to us."
        body="If you are not sure yet, a short conversation is enough. We will tell you plainly whether we are the right partner."
        onAction={() => goToContact()}
      />
    </article>
  )
}
