import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import heroBg1 from '@/assets/hero-bg-1.png'
import heroBg2 from '@/assets/hero-bg-2.png'
import { headlineLines } from '@/lib/utils.js'
import { mediaUrl } from '@/lib/mediaUrl.js'
import { useSite } from '@/context/SiteData.jsx'

export default function Home() {
  const { settings, pages, slides, goTo, goToContact, openWing } = useSite()
  const [current, setCurrent] = useState(0)
  const home = pages.home || {}
  const motto = settings.motto || home.eyebrow || 'MAT77 Corporate Group'
  const fallbackImages = [settings.hero_image_1 || heroBg1, settings.hero_image_2 || heroBg2]
  const fallback = [
    { title: home.headline, subtitle: settings.tagline || home.body, imageUrl: fallbackImages[0], videoUrl: settings.hero_video || '' },
    { title: home.headline, subtitle: settings.tagline || home.body, imageUrl: fallbackImages[1] },
  ]
  const cmsSlides = (slides || []).filter((slide) => slide.title || slide.subtitle || slide.imageUrl || slide.videoUrl)
  const backgrounds = cmsSlides.length
    ? cmsSlides.map((slide, index) => ({
        ...slide,
        imageUrl: slide.imageUrl || slide.videoUrl ? slide.imageUrl : fallbackImages[index % fallbackImages.length],
      }))
    : fallback
  const slide = backgrounds[current] || backgrounds[0] || {}
  const lines = headlineLines(slide.title || home.headline, 'Global|Solutions')
  const tagline = slide.subtitle || settings.tagline || home.body || ''
  const longTitle = lines.join(' ').length > 22

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % backgrounds.length)
    }, 9000)
    return () => clearInterval(interval)
  }, [backgrounds.length])

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      <div className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          {backgrounds.map((item, index) => (
            <motion.div
              key={item.id || item.imageUrl || item.videoUrl || index}
              animate={{ opacity: index === current ? 1 : 0, scale: index === current ? 1 : 1.04 }}
              transition={{ duration: 1.1, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              {item.videoUrl ? (
                <video className="absolute inset-0 h-full w-full object-cover" src={mediaUrl(item.videoUrl)} autoPlay muted loop playsInline />
              ) : (
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${mediaUrl(item.imageUrl) || item.imageUrl})` }}
                />
              )}
            </motion.div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020b05]/75 via-[#051208]/40 to-[#030f07]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#020b05_100%)]" />
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center pt-24 pb-28">
          <div className="max-w-7xl mx-auto w-full px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="mb-5">
            <span className="hero-kicker inline-block text-[#e8f5e4] text-[10px] sm:text-xs font-semibold tracking-[0.32em] uppercase border border-white/35 bg-[#020b05]/70 px-4 py-2">
              {motto}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className={`hero-copy ${longTitle ? 'text-[clamp(1.7rem,4vw,3.1rem)]' : 'text-[clamp(2rem,5vw,3.8rem)]'} font-black text-white leading-[1.12] tracking-[-0.03em] mb-4 max-w-3xl mx-auto`}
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

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-copy text-white/65 text-sm md:text-base font-light max-w-xl mx-auto mb-8 tracking-wide leading-relaxed"
          >
            {tagline}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.52 }} className="hero-copy flex flex-col sm:flex-row gap-3 justify-center">
            <button type="button" onClick={() => goToContact()} className="group flex items-center justify-center gap-2 bg-[#1a5c2a] hover:bg-[#22782f] text-white px-6 py-3 text-xs font-semibold tracking-widest uppercase">
              Talk to us
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button type="button" onClick={() => goTo('services')} className="group flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white/80 hover:text-white px-6 py-3 text-xs font-semibold tracking-widest uppercase">
              See services
            </button>
            <button type="button" onClick={() => openWing('south-north')} className="group flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white/80 hover:text-white px-6 py-3 text-xs font-semibold tracking-widest uppercase">
              Study abroad
            </button>
          </motion.div>
          </div>

          {backgrounds.length > 1 ? (
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
              {backgrounds.map((item, index) => (
                <button
                  key={item.id || index}
                  type="button"
                  aria-label={`Show welcome slide ${index + 1}`}
                  onClick={() => setCurrent(index)}
                  className={`h-1.5 rounded-full transition-all ${index === current ? 'w-8 bg-[#a8d5a2]' : 'w-3 bg-white/30'}`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
