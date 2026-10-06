import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageCta } from '@/components/page/PageChrome.jsx'
import Photo from '@/components/Photo.jsx'
import { IconFrame, ListBullet, ServiceIcon } from '@/lib/icons.jsx'
import { mediaUrl } from '@/lib/mediaUrl.js'
import { firstParagraph } from '@/lib/paragraphs.js'
import { parseServicePage } from '@/lib/parseServicePage.js'
import { serviceShots } from '@/lib/deepCopy.js'

export default function ServiceDetail({
  wingLabel,
  crumbs,
  title,
  icon,
  imageUrl,
  body,
  extra,
  highlights = [],
  photoset = 'north',
  slug,
  related = [],
  relatedTo,
  onContact,
}) {
  const parsed = parseServicePage(body, extra || {})
  const shots = serviceShots(slug, photoset)

  return (
    <article>
      <section className="pt-28 pb-8">
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
          {crumbs}

          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4">{wingLabel}</p>
          <div className="flex items-start gap-5 mb-8">
            <IconFrame name={icon} size={26} className="h-14 w-14 hidden sm:inline-flex" />
            <h1
              className="text-[clamp(2.4rem,5.5vw,4.6rem)] font-black text-white leading-[1.05] tracking-[-0.03em] max-w-4xl"
              style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
            >
              {title}
            </h1>
          </div>

          <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-16 items-start">
            <div className="space-y-5 max-w-2xl">
              {parsed.intro.map((text) => (
                <p key={text.slice(0, 48)} className="text-white/60 text-base md:text-lg leading-relaxed">
                  {text}
                </p>
              ))}
            </div>

            <aside className="border border-white/10 bg-[#071a0e] p-8">
              <div className="text-[#6ab87a] mb-6">
                {imageUrl ? (
                  <img src={mediaUrl(imageUrl)} alt="" className="w-full max-h-48 object-cover mb-4" />
                ) : (
                  <IconFrame name={icon} size={28} className="h-14 w-14" />
                )}
              </div>
              <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-5">What you get</p>
              <ul className="space-y-4">
                {(highlights.length
                  ? highlights
                  : ['A path you can follow', 'A named contact', 'Language you can reuse']
                ).map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-[#6ab87a] mt-0.5">
                      <ServiceIcon name="check" size={16} />
                    </span>
                    <span className="text-white/80 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {parsed.essay?.length ? (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-8">
          <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">The work in detail</p>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-10 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            What this service actually covers
          </h2>
          <div className="max-w-3xl space-y-5">
            {parsed.essay.map((text) => (
              <p key={text.slice(0, 48)} className="text-white/60 text-base md:text-lg leading-relaxed">
                {text}
              </p>
            ))}
          </div>
        </section>
      ) : null}

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-12">
        <div className="grid md:grid-cols-3 gap-4">
          {shots.map((shot) => (
            <figure key={shot.src}>
              <Photo src={shot.src} alt={shot.alt} className="w-full h-52 object-cover" />
              <figcaption className="text-white/35 text-xs mt-3 leading-relaxed">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {parsed.plain.length ? (
        <section className="bg-[#071a0e] py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[auto_1fr] gap-8 items-start">
            <IconFrame name="book" size={22} />
            <div>
              <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">In plain terms</p>
              <h2
                className="text-white text-3xl md:text-4xl font-black mb-8 max-w-3xl"
                style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
              >
                What this actually means
              </h2>
              <div className="max-w-3xl space-y-5">
                {parsed.plain.map((text) => (
                  <p key={text.slice(0, 40)} className="text-white/58 text-base md:text-lg leading-relaxed">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {parsed.looksLike.length ? (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-center gap-4 mb-3">
            <IconFrame name="messages" size={20} />
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">What this looks like</p>
          </div>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-10 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            Situations where people open this page
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {parsed.looksLike.map((item) => (
              <div key={item} className="border border-white/10 p-8">
                <span className="text-[#6ab87a] mb-4 inline-flex">
                  <ServiceIcon name="check" size={18} />
                </span>
                <p className="text-white/65 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {parsed.practice?.length ? (
        <section className="bg-[#071a0e] py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-4 mb-3">
              <IconFrame name="briefcase" size={20} />
              <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">What we actually do</p>
            </div>
            <h2
              className="text-white text-3xl md:text-4xl font-black mb-10 max-w-3xl"
              style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
            >
              The work on the ground, not the slogan
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {parsed.practice.map((item) => (
                <div key={item} className="border border-white/10 p-6 bg-[#030f07] flex gap-3">
                  <ListBullet className="mt-2" />
                  <p className="text-white/65 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {(parsed.who || parsed.ready.length) && (
        <section className="bg-[#071a0e] py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12">
            {parsed.who ? (
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <IconFrame name="person" size={20} />
                  <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">Who it is for</p>
                </div>
                <h2
                  className="text-white text-3xl font-black mb-6"
                  style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
                >
                  If this is your brief, you are in the right place
                </h2>
                {parsed.who.split(/\n{2,}/).map((text) => (
                  <p key={text.slice(0, 40)} className="text-white/55 leading-relaxed mb-4">
                    {text}
                  </p>
                ))}
              </div>
            ) : null}
            {parsed.ready.length ? (
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <IconFrame name="clipboard" size={20} />
                  <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">What you should have ready</p>
                </div>
                <h2
                  className="text-white text-3xl font-black mb-6"
                  style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
                >
                  Bring what you already have
                </h2>
                <ul className="space-y-4">
                  {parsed.ready.map((item) => (
                    <li key={item} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                      <ListBullet />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      )}

      {parsed.process.length ? (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-center gap-4 mb-3">
            <IconFrame name="steps" size={20} />
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">How the work runs</p>
          </div>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-12 max-w-3xl"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            From the first conversation to a decision you can explain
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {parsed.process.map((item, index) => (
              <div key={item} className="border border-white/10 p-8">
                <p className="text-3xl font-black text-[#2d7a3a] mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="text-white/65 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {parsed.timing?.length ? (
        <section className="bg-[#071a0e] py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[auto_1fr] gap-8 items-start">
            <IconFrame name="clock" size={22} />
            <div>
              <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">Time, cost and how we start</p>
              <h2
                className="text-white text-3xl md:text-4xl font-black mb-8 max-w-3xl"
                style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
              >
                What to expect before anyone is billed
              </h2>
              <div className="max-w-3xl space-y-5">
                {parsed.timing.map((text) => (
                  <p key={text.slice(0, 40)} className="text-white/58 text-base md:text-lg leading-relaxed">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {(parsed.leave || parsed.notDo) && (
        <section className="border-y border-white/10 bg-[#071a0e] py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-6">
            {parsed.leave ? (
              <div className="border border-white/10 p-8 bg-[#030f07]">
                <div className="flex items-center gap-4 mb-4">
                  <IconFrame name="badge" size={20} />
                  <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">What you leave with</p>
                </div>
                <h3 className="text-white text-2xl font-black mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  Usable the next morning
                </h3>
                {parsed.leave.split(/\n{2,}/).map((text) => (
                  <p key={text.slice(0, 40)} className="text-white/55 text-sm leading-relaxed mb-4">
                    {text}
                  </p>
                ))}
              </div>
            ) : null}
            {parsed.notDo ? (
              <div className="border border-white/10 p-8 bg-[#030f07]">
                <div className="flex items-center gap-4 mb-4">
                  <IconFrame name="ban" size={20} />
                  <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">What we will not do</p>
                </div>
                <h3 className="text-white text-2xl font-black mb-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  Plain limits
                </h3>
                {parsed.notDo.split(/\n{2,}/).map((text) => (
                  <p key={text.slice(0, 40)} className="text-white/55 text-sm leading-relaxed mb-4">
                    {text}
                  </p>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      )}

      {parsed.nextPage ? (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
          <div className="border border-white/10 p-8 md:p-10 flex gap-5 items-start">
            <IconFrame name="globe" size={20} />
            <div>
              <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">When to open another page</p>
              <p className="text-white/60 leading-relaxed max-w-3xl">{parsed.nextPage}</p>
            </div>
          </div>
        </section>
      ) : null}

      {parsed.faqs.length ? (
        <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-center gap-4 mb-3">
            <IconFrame name="help" size={20} />
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">Questions we hear</p>
          </div>
          <h2
            className="text-white text-3xl md:text-4xl font-black mb-12"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            Plain answers
          </h2>
          <div className="max-w-3xl space-y-8">
            {parsed.faqs.map((item) => (
              <div key={item.q} className="border-b border-white/10 pb-8">
                <h3 className="text-white text-lg font-semibold mb-3">{item.q}</h3>
                <p className="text-white/55 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <PageCta
        title="If this is the right page, write to us."
        body="If it is not, write anyway. Name this service if you can. We will tell you which page to open next."
        onAction={onContact}
      />

      {related.length > 0 && (
        <section className="border-t border-white/10 pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16">
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-3">More from this wing</p>
            <h2
              className="text-white text-3xl font-black mb-10 tracking-[-0.02em]"
              style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
            >
              Continue exploring
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
              {related.map((item) => (
                <Link
                  key={item.key}
                  to={relatedTo(item)}
                  className="group block bg-[#030f07] hover:bg-[#071a0e] p-8 no-underline transition-colors"
                >
                  <div className="mb-5">
                    <IconFrame name={item.icon} size={18} />
                  </div>
                  <h3
                    className="text-white font-bold mb-2 group-hover:text-[#a8d5a2]"
                    style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
                  >
                    {item.name}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">{firstParagraph(item.description)}</p>
                  <span className="inline-flex items-center gap-2 text-[#6ab87a] text-xs font-semibold tracking-widest uppercase">
                    Read this service
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
