import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageCta, PageHero } from '@/components/page/PageChrome.jsx'
import Photo from '@/components/Photo.jsx'
import { ListBullet, ServiceIcon } from '@/lib/icons.jsx'
import { useSite } from '@/context/SiteData.jsx'
import { photos, servicesDeep } from '@/lib/deepCopy.js'
import { firstAndRest, parseJsonSetting, pickList, pickText } from '@/lib/pageBlocks.js'
import { wingPath } from '@/lib/pageRoutes.js'
import { firstParagraph, slugify } from '@/lib/paragraphs.js'
import { wings } from '@/lib/wings.js'

export default function ServicesLanding() {
  const { pages, settings, services, gateway, goToContact } = useSite()
  const page = pages.services || {}
  const extra = parseJsonSetting(settings.services_extra, {})
  const split = firstAndRest(page.body, 2)
  const whyCome = pickList(extra.whyCome, servicesDeep.whyCome)
  const conversation = extra.conversation?.title
    ? {
        kicker: extra.conversation.kicker || servicesDeep.conversation.kicker,
        title: extra.conversation.title,
        body: pickList(extra.conversation.body, servicesDeep.conversation.body),
      }
    : servicesDeep.conversation
  const platform = pickList(extra.platform, servicesDeep.platform)
  const northStory = pickList(extra.northStory, servicesDeep.northStory)
  const southStory = pickList(extra.southStory, servicesDeep.southStory)
  const engagement = pickList(extra.engagement, servicesDeep.engagement)
  const firstMeeting = pickList(extra.firstMeeting, servicesDeep.firstMeeting)
  const who = pickList(extra.who, servicesDeep.who)
  const needFromYou = pickList(extra.needFromYou, servicesDeep.needFromYou)
  const notFor = pickList(extra.notFor, servicesDeep.notFor)
  const outcomes = pickList(extra.outcomes, servicesDeep.outcomes)
  const faqs = pickList(extra.faqs, servicesDeep.faqs)

  return (
    <article>
      <PageHero
        eyebrow={pickText(page.eyebrow, 'The work')}
        headline={pickText(page.headline, servicesDeep.headline)}
        fallbackHeadline="What we can|take on"
        body={pickText(split.first, Array.isArray(servicesDeep.hero) ? servicesDeep.hero.join('\n\n') : servicesDeep.hero)}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-8">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Why people write</p>
        <h2
          className="text-white text-3xl md:text-4xl font-black mb-10 max-w-3xl"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          Three kinds of problem, one group
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {whyCome.map((item) => (
            <div key={item.title} className="border border-white/10 p-8 bg-[#071a0e]">
              <h3 className="text-white text-xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                {item.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">{conversation.kicker}</p>
        <h2
          className="text-white text-3xl md:text-4xl font-black mb-6 max-w-3xl"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          {conversation.title}
        </h2>
        <div className="max-w-3xl space-y-4 mb-12">
          {conversation.body.map((text) => (
            <p key={text.slice(0, 40)} className="text-white/58 leading-relaxed">
              {text}
            </p>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { src: photos.meeting, alt: 'Colleagues in a working meeting', caption: 'A named person, not another inbox.' },
            { src: photos.counsel, alt: 'An adviser in conversation with a client', caption: 'The first hour should already be useful.' },
            { src: photos.handshake, alt: 'An agreement after a conversation', caption: 'Language a board can reuse.' },
            { src: photos.family, alt: 'A family talking together', caption: 'Parents sit in the same conversation.' },
          ].map((shot) => (
            <figure key={shot.src}>
              <Photo src={shot.src} alt={shot.alt} className="w-full h-56 object-cover" />
              <figcaption className="text-white/35 text-xs mt-3 leading-relaxed">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {platform.map((item) => {
            const wing = wings.find((entry) => entry.id === item.wing)
            return (
              <Link
                key={item.wing}
                to={wingPath(item.wing)}
                className="group block text-left bg-[#071a0e] hover:bg-[#0a2414] p-10 border border-white/8 hover:border-[#2d7a3a] no-underline transition-all"
              >
                <div className="text-[#6ab87a] mb-5">
                  <ServiceIcon name={wing?.icon} size={26} />
                </div>
                <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.3em] uppercase mb-4">{item.kicker}</p>
                <h2
                  className="text-white text-3xl md:text-4xl font-black mb-5 tracking-[-0.02em] group-hover:text-[#a8d5a2]"
                  style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
                >
                  {item.title}
                </h2>
                <p className="text-white/50 text-base leading-relaxed mb-6">{item.body}</p>
                <ul className="space-y-3 mb-8">
                  {(item.points || []).map((point) => (
                    <li key={point} className="flex gap-3 text-white/65 text-sm leading-relaxed">
                      <ListBullet />
                      {point}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-2 text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase">
                  Open this wing
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-14 items-center">
        <figure>
          <Photo src={photos.city} alt="Organisations and programmes in the city" className="w-full h-[400px] object-cover" />
          <figcaption className="text-white/35 text-xs mt-3">Wing North South — organisations and programmes.</figcaption>
        </figure>
        <div>
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Wing North South</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-6"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            Work that has to run after the workshop
          </h2>
          <div className="space-y-4">
            {northStory.map((text) => (
              <p key={text.slice(0, 36)} className="text-white/58 leading-relaxed">
                {text}
              </p>
            ))}
          </div>
          <Link to="/services/north-south" className="inline-flex items-center gap-2 mt-8 text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase no-underline">
            All organisation services
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="bg-[#071a0e] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">For organisations</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-4 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            How the organisation services sit together
          </h2>
          <p className="text-white/50 max-w-2xl mb-12 leading-relaxed">
            You do not have to read every page. Start with the cluster that matches the brief. Each name opens a full service page.
          </p>
          <div className="grid lg:grid-cols-3 gap-6">
            {servicesDeep.northClusters.map((cluster) => (
              <div key={cluster.title} className="border border-white/10 p-8 bg-[#030f07]">
                <h3 className="text-white text-xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  {cluster.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{cluster.body}</p>
                <ul className="space-y-2">
                  {cluster.services.map((name) => (
                    <li key={name}>
                      <Link to={`/services/${slugify(name)}`} className="text-[#a8d5a2] text-sm no-underline hover:text-white">
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-14 items-center">
        <div className="lg:order-2">
          <Photo src={photos.campus} alt="A university campus abroad" className="w-full h-[400px] object-cover" />
          <p className="text-white/35 text-xs mt-3">Wing South North — study and career pathways.</p>
        </div>
        <div>
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Wing South North</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-6"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            A path you can follow without guessing
          </h2>
          <div className="space-y-4">
            {southStory.map((text) => (
              <p key={text.slice(0, 36)} className="text-white/58 leading-relaxed">
                {text}
              </p>
            ))}
          </div>
          <Link to="/services/south-north" className="inline-flex items-center gap-2 mt-8 text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase no-underline">
            All study services
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#071a0e] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
          <figure>
            <Photo src={photos.family} alt="A family talking about a decision" className="w-full h-[420px] object-cover" />
            <figcaption className="text-white/35 text-xs mt-3">
              Costs, documents and next steps belong in one conversation.
            </figcaption>
          </figure>
          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">For students and families</p>
            <h2
              className="text-white text-3xl md:text-4xl font-black mb-10"
              style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
            >
              Enter at the step you are already on
            </h2>
            <div className="space-y-8">
              {servicesDeep.southClusters.map((cluster) => (
                <div key={cluster.title} className="border-b border-white/10 pb-8 last:border-0 last:pb-0">
                  <h3 className="text-white text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                    {cluster.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">{cluster.body}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {cluster.services.map((name) => (
                      <Link
                        key={name}
                        to={`/services/south-north/${slugify(name)}`}
                        className="text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase no-underline hover:text-white"
                      >
                        {name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">How an engagement runs</p>
        <h2
          className="text-white text-3xl md:text-4xl font-black mb-12 max-w-3xl"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          Six steps from the first note to a decision you can explain
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {engagement.map((item) => (
            <div key={item.step} className="border border-white/10 p-8">
              <p className="text-4xl font-black text-[#2d7a3a] mb-5" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                {item.step}
              </p>
              <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                {item.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#071a0e] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <figure>
            <Photo src={photos.workshop} alt="A first working meeting" className="w-full h-[400px] object-cover" />
            <figcaption className="text-white/35 text-xs mt-3">The first conversation is to see whether we are the right partner.</figcaption>
          </figure>
          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">The first meeting</p>
            <h2
              className="text-white text-3xl md:text-4xl font-black mb-8"
              style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
            >
              What that hour is for
            </h2>
            <div className="space-y-8">
              {firstMeeting.map((item) => (
                <div key={item.title}>
                  <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-3 gap-6">
        <div className="border border-white/10 p-8">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">Who this is for</p>
          <ul className="space-y-4">
            {who.map((line) => (
              <li key={line} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                <ListBullet />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-white/10 p-8">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">What we need from you</p>
          <ul className="space-y-4">
            {needFromYou.map((line) => (
              <li key={line} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                <ListBullet />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-white/10 p-8">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">What we will not do</p>
          <ul className="space-y-4">
            {notFor.map((line) => (
              <li key={line} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                <ListBullet />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#071a0e] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">What you leave with</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-12 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            The outcome should be usable the next morning
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {outcomes.map((item) => (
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

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Wing North South</p>
          <h2 className="text-white text-2xl font-black mb-6" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
            Every organisation service, in full
          </h2>
          <ul className="space-y-5">
            {services.map((item) => (
              <li key={item.slug}>
                <Link to={`/services/${item.slug}`} className="text-white/75 hover:text-[#a8d5a2] text-sm no-underline">
                  {item.name}
                  <span className="block text-white/40 text-xs mt-1 leading-relaxed">{firstParagraph(item.description)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Wing South North</p>
          <h2 className="text-white text-2xl font-black mb-6" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
            Every study service, in full
          </h2>
          <ul className="space-y-5">
            {(gateway.support || []).map((item) => (
              <li key={item.title}>
                <Link to={`/services/south-north/${slugify(item.title)}`} className="text-white/75 hover:text-[#a8d5a2] text-sm no-underline">
                  {item.title}
                  <span className="block text-white/40 text-xs mt-1 leading-relaxed">{firstParagraph(item.description)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Photo src={photos.students} alt="Students walking on a campus" className="w-full h-56 object-cover mt-10" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-8">
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Questions before you write</p>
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
        title="If a page is not the right fit, write anyway."
        body="Name the wing if you know it. We will tell you which service to open, or whether another firm is a better start."
        onAction={() => goToContact()}
      />
    </article>
  )
}
