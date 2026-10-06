import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ServiceIcon } from '@/lib/icons.jsx'
import { firstParagraph, paragraphsFrom } from '@/lib/paragraphs.js'
import { headlineLines } from '@/lib/utils.js'

export function PageIntro({ eyebrow, headline, fallbackHeadline, body, fallbackBody }) {
  const lines = headlineLines(headline, fallbackHeadline)
  const paragraphs = paragraphsFrom(body || fallbackBody)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-12">
      <span className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase mb-4 block">{eyebrow}</span>
      <h2 className="text-[clamp(2rem,4.4vw,3.6rem)] font-black text-white leading-[1.08] tracking-[-0.03em]" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
        {lines.slice(0, -1).map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
        <span style={{ color: '#a8d5a2' }}>{lines[lines.length - 1]}</span>
      </h2>
      <div className="mt-6 max-w-3xl space-y-4">
        {paragraphs.map((text) => (
          <p key={text.slice(0, 48)} className="text-white/55 text-base md:text-lg leading-relaxed">
            {text}
          </p>
        ))}
      </div>
    </motion.div>
  )
}

function highlightList(highlights) {
  if (Array.isArray(highlights)) {
    return highlights.map((item) => String(item || '').trim()).filter(Boolean)
  }
  return String(highlights || '')
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean)
}

export function ServiceCard({ name, description, icon, index = 0, onOpen, to, highlights }) {
  const points = highlightList(highlights).slice(0, 3)
  const className = 'group relative block w-full h-full bg-[#030f07] hover:bg-[#071a0e] p-8 text-left transition-all duration-300 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a8d5a2] no-underline'
  const inner = (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.4, delay: index * 0.04 }} viewport={{ once: true, margin: '-50px' }} className="flex h-full flex-col">
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#6ab87a] scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-bottom" />
      <div className="mb-5">
        <span className="inline-flex h-11 w-11 items-center justify-center border border-[#2d7a3a]/45 bg-[#071a0e] text-[#6ab87a] group-hover:text-[#a8d5a2] group-hover:border-[#6ab87a]/70 transition-colors">
          <ServiceIcon name={icon} size={20} />
        </span>
      </div>
      <h3 className="text-white font-bold text-lg mb-3 tracking-wide group-hover:text-[#a8d5a2] transition-colors duration-300" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
        {name}
      </h3>
      <p className="text-white/55 text-sm leading-relaxed mb-4">{firstParagraph(description)}</p>
      {points.length > 0 ? (
        <ul className="mb-6 space-y-2">
          {points.map((item) => (
            <li key={item} className="flex gap-2 text-white/45 text-xs leading-relaxed">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#6ab87a]" />
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      <span className="mt-auto flex items-center text-[#6ab87a] text-xs font-semibold tracking-widest uppercase gap-2">
        Read this service
        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </motion.div>
  )
  if (to) {
    return (
      <Link to={to} aria-label={`Learn more about ${name}`} className={className}>
        {inner}
      </Link>
    )
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Learn more about ${name}`}
      className={className}
    >
      {inner}
    </button>
  )
}

export function WingChoiceCard({ wing, index = 0, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block w-full text-left bg-[#030f07] hover:bg-[#071a0e] p-10 border border-white/8 hover:border-[#2d7a3a] transition-all duration-300"
    >
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
        <div className="text-[#6ab87a] mb-5">
          <ServiceIcon name={wing.icon} size={26} />
        </div>
        <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.3em] uppercase mb-4">{wing.audience}</p>
        <h3 className="text-white text-3xl md:text-4xl font-black mb-5 tracking-[-0.02em] group-hover:text-[#a8d5a2] transition-colors" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
          {wing.name}
        </h3>
        <p className="text-white/50 text-base leading-relaxed mb-8">{wing.summary}</p>
        <span className="inline-flex items-center gap-2 text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase">
          Choose this wing
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </motion.div>
    </button>
  )
}
