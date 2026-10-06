import { motion } from 'framer-motion'
import { useSite } from '@/context/SiteData.jsx'
import CountUpValue from '@/components/CountUpValue.jsx'
import Photo from '@/components/Photo.jsx'
import { ListBullet, StatIcon } from '@/lib/icons.jsx'
import { headlineLines } from '@/lib/utils.js'
import { mediaUrl } from '@/lib/mediaUrl.js'
import { paragraphsFrom } from '@/lib/paragraphs.js'
import { photos } from '@/lib/deepCopy.js'

export default function About() {
  const { pages, settings, stats } = useSite()
  const page = pages.about || {}
  const highlights = (settings.about_highlights || '').split('|').filter(Boolean)
  const fromBody = paragraphsFrom(page.body)
  const paragraphs = fromBody.length ? fromBody : [settings.about_mission].filter(Boolean)
  const aboutVideo = settings.about_video || page.videoUrl
  const aboutImage = settings.about_image || page.imageUrl
  const lines = headlineLines(page.headline, 'About|Our Work')

  return (
    <section id="about" className="min-h-screen bg-[#030f07] flex flex-col scroll-mt-20">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#2d7a3a] to-transparent" />
      <div className="flex-1 flex items-center py-28">
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-6">
            <span className="text-[#6ab87a] text-xs font-semibold tracking-[0.35em] uppercase">{page.eyebrow || 'Who We Are'}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }} viewport={{ once: true }}
                className="text-[clamp(2rem,4.4vw,3.6rem)] font-black text-white leading-[1.08] tracking-[-0.03em] mb-10"
                style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
              >
                {lines.map((line, index) => (
                  <span key={`${line}-${index}`}>
                    {index === 1 ? <span style={{ color: '#a8d5a2' }}>{line}</span> : line}
                    {index < lines.length - 1 ? <br /> : null}
                  </span>
                ))}
              </motion.h2>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} viewport={{ once: true }} className="space-y-5">
                {paragraphs.map((text, index) => (
                  <p key={`${index}-${text.slice(0, 24)}`} className="text-white/60 text-lg leading-relaxed">{text}</p>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} viewport={{ once: true }} className="mt-10 space-y-4">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <ListBullet className="mt-2" />
                    <span className="text-white/80 text-sm font-medium tracking-wide">{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="overflow-hidden border border-white/8 bg-[#071a0e]">
                  {aboutVideo ? (
                    <video src={mediaUrl(aboutVideo)} className="w-full h-[280px] md:h-[420px] object-cover" controls />
                  ) : (
                    <Photo
                      src={mediaUrl(aboutImage) || photos.meeting}
                      alt="A working meeting at MAT77"
                      className="w-full h-[280px] md:h-[420px] object-cover"
                    />
                  )}
                </div>
                <div className="overflow-hidden border border-white/8 bg-[#071a0e] mt-10">
                  <Photo
                    src={photos.city}
                    alt="A city where MAT77 works"
                    className="w-full h-[280px] md:h-[420px] object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border border-[#2d7a3a]/40 pointer-events-none" />
              <div className="absolute -top-4 -left-4 w-16 h-16 border border-[#2d7a3a]/20 pointer-events-none" />
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }} viewport={{ once: true }} className="mt-24 grid grid-cols-3 border-t border-white/10 pt-12 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-3">
                  <StatIcon label={stat.label} emoji={stat.emoji} />
                </div>
                <div className="text-[clamp(2rem,4vw,3.2rem)] font-black text-[#a8d5a2] tracking-tight" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                  <CountUpValue value={stat.value} />
                </div>
                <div className="text-white/40 text-xs tracking-[0.2em] uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
