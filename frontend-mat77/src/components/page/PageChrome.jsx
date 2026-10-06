import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { headlineLines } from '@/lib/utils.js'
import { paragraphsFrom } from '@/lib/paragraphs.js'

export function PageCrumbs({ items }) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-xs tracking-widest uppercase text-white/40 mb-10">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          {index > 0 ? <ChevronRight size={12} /> : null}
          {item.to ? (
            <Link to={item.to} className="hover:text-white no-underline">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#a8d5a2]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

export function PageHero({ eyebrow, headline, fallbackHeadline, body, image, crumbs }) {
  const lines = headlineLines(headline, fallbackHeadline)
  const paragraphs = paragraphsFrom(body)

  return (
    <header className="relative overflow-hidden pt-28">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
      {image ? (
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${image})` }} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030f07]/70 via-[#030f07]/85 to-[#030f07]" />
        </div>
      ) : null}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-20">
        {crumbs ? <PageCrumbs items={crumbs} /> : null}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="text-[clamp(2.2rem,5vw,4.4rem)] font-black text-white leading-[1.05] tracking-[-0.03em] max-w-4xl"
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          {lines.slice(0, -1).map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
          <span style={{ color: '#a8d5a2' }}>{lines[lines.length - 1]}</span>
        </motion.h1>
        {paragraphs.length ? (
          <div className="mt-8 max-w-3xl space-y-4">
            {paragraphs.map((text) => (
              <p key={text.slice(0, 48)} className="text-white/60 text-base md:text-lg leading-relaxed">
                {text}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  )
}

export function PageCta({ title, body, actionLabel = 'Talk to us', onAction }) {
  return (
    <section className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="max-w-2xl">
          <h2
            className="text-white text-3xl md:text-4xl font-black tracking-[-0.02em] mb-4"
            style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
          >
            {title}
          </h2>
          <p className="text-white/50 text-base leading-relaxed">{body}</p>
        </div>
        <button
          type="button"
          onClick={onAction}
          className="group inline-flex items-center justify-center gap-3 bg-[#1a5c2a] hover:bg-[#22782f] text-white px-8 py-4 text-xs font-semibold tracking-widest uppercase shrink-0"
        >
          {actionLabel}
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  )
}
