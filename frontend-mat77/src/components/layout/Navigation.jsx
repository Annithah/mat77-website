import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import logo from '@/assets/logo.png'
import { sections } from '@/lib/scroll.js'
import { sectionFromPath } from '@/lib/pageRoutes.js'
import { wings } from '@/lib/wings.js'
import { useSite } from '@/context/SiteData.jsx'
import { useTheme } from '@/context/Theme.jsx'
import { ServiceIcon } from '@/lib/icons.jsx'

export default function Navigation() {
  const { settings, goTo, openWing } = useSite()
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const brandLogo = settings.logo_url || logo
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(null)
  const closeTimer = useRef(null)

  const menus = {
    services: wings.map((wing) => ({
      key: wing.id,
      name: wing.name,
      description: wing.summary,
      icon: wing.icon,
      onSelect: () => openWing(wing.id),
    })),
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = sections.map((section) => section.id)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActiveSection(visible.target.id)
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0.15, 0.35, 0.6] },
    )
    ids.forEach((id) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })
    return () => observer.disconnect()
  }, [location.pathname])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const go = (id) => {
    setIsMenuOpen(false)
    setOpenMenu(null)
    setMobileOpen(null)
    goTo(id)
  }

  const showMenu = (id) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenMenu(id)
  }

  const hideMenu = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160)
  }

  const pathSection = sectionFromPath(location.pathname)
  const currentSection = location.pathname === '/' ? activeSection : pathSection
  const openItems = openMenu ? menus[openMenu] || [] : []

  const navClass = location.pathname === '/' && currentSection === 'home' && !isScrolled && !openMenu
    ? 'bg-transparent border-transparent'
    : 'bg-[#071a0e]/95 backdrop-blur-lg border-b border-white/10'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navClass}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">
          <button type="button" onClick={() => go('home')} className="flex items-center gap-3" aria-label="MAT77 home">
            <img src={brandLogo} alt="Mat77 Inc." className="h-10 w-auto" />
            <span className="nav-brand hidden sm:block text-sm font-medium tracking-[0.18em] uppercase text-white">
              Corporate Group
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {sections.map((section) => {
              const hasMenu = Boolean(section.menu && menus[section.menu]?.length)
              const isOpen = openMenu === section.menu
              return (
                <div
                  key={section.id}
                  className="relative"
                  onMouseEnter={() => hasMenu && showMenu(section.menu)}
                  onMouseLeave={hasMenu ? hideMenu : undefined}
                >
                  <button
                    type="button"
                    onClick={() => go(section.id)}
                    aria-expanded={hasMenu ? isOpen : undefined}
                    aria-haspopup={hasMenu ? 'true' : undefined}
                    className={`relative flex items-center gap-1 px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                      currentSection === section.id || isOpen ? 'text-[#a8d5a2]' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {section.label}
                    {hasMenu ? <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} /> : null}
                    {currentSection === section.id && (
                      <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-4 right-4 h-px bg-[#a8d5a2]" />
                    )}
                  </button>
                </div>
              )
            })}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="ml-3 p-2.5 text-white/70 hover:text-white border border-white/10 hover:border-white/30"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              type="button"
              onClick={() => go('contact')}
              aria-label="Get started by contacting MAT77"
              className="ml-3 px-5 py-2.5 bg-[#1a5c2a] hover:bg-[#22782f] border border-[#2d7a3a] text-white text-sm font-medium tracking-wide rounded transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a8d5a2]"
            >
              Get Started
            </button>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2.5 text-white hover:text-[#a8d5a2] border border-white/20"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="p-2 text-white hover:text-[#a8d5a2]"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {openItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            onMouseEnter={() => showMenu(openMenu)}
            onMouseLeave={hideMenu}
            className="hidden md:block border-t border-white/10 bg-[#071a0e]/98 backdrop-blur-xl shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[#6ab87a] text-[11px] font-semibold tracking-[0.3em] uppercase mb-1">
                    Services
                  </p>
                  <p className="text-white/50 text-sm">Choose a wing, then open the service you need.</p>
                </div>
                <button
                  type="button"
                  onClick={() => go('services')}
                  className="text-[#a8d5a2] text-xs font-semibold tracking-widest uppercase"
                >
                  View all
                </button>
              </div>
              <div className={`grid gap-2 ${openItems.length > 6 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
                {openItems.map((item) => {
                  const inner = (
                    <>
                      <div className="mt-0.5 text-[#6ab87a] group-hover:text-[#a8d5a2]">
                        <ServiceIcon name={item.icon} size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium group-hover:text-[#a8d5a2] transition-colors">{item.name}</p>
                        {item.description ? (
                          <p className="text-white/40 text-xs leading-relaxed mt-1 line-clamp-2">{item.description}</p>
                        ) : null}
                      </div>
                    </>
                  )
                  const className = 'group flex items-start gap-3 rounded-sm p-3 text-left no-underline hover:bg-white/5 transition-colors w-full'
                  if (item.onSelect) {
                    return (
                      <button key={item.key} type="button" onClick={() => { setOpenMenu(null); item.onSelect() }} className={className}>
                        {inner}
                      </button>
                    )
                  }
                  return (
                    <button key={item.key} type="button" onClick={() => go('services')} className={className}>
                      {inner}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#071a0e] border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 space-y-1">
              {sections.map((section) => {
                const items = section.menu ? menus[section.menu] || [] : []
                const expanded = mobileOpen === section.id
                return (
                  <div key={section.id} className="border-b border-white/5">
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => go(section.id)}
                        className={`flex-1 text-left px-3 py-3 text-sm font-medium tracking-wide ${
                          currentSection === section.id ? 'text-[#a8d5a2]' : 'text-white/60'
                        }`}
                      >
                        {section.label}
                      </button>
                      {items.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => setMobileOpen(expanded ? null : section.id)}
                          className="px-3 py-3 text-white/50"
                          aria-expanded={expanded}
                          aria-label={`Show ${section.label} items`}
                        >
                          <ChevronDown size={16} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                      ) : null}
                    </div>
                    {expanded && items.length > 0 ? (
                      <div className="pb-3 pl-5 space-y-1">
                        {items.map((item) => (
                            <button
                              key={item.key}
                              type="button"
                              onClick={() => {
                                setIsMenuOpen(false)
                                if (item.onSelect) item.onSelect()
                                else go(section.id)
                              }}
                              className="block w-full text-left py-2 text-sm text-white/55 hover:text-white"
                            >
                              {item.name}
                            </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                )
              })}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="mt-3 inline-flex items-center justify-center p-2.5 text-white border border-white/20"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                type="button"
                onClick={() => go('contact')}
                aria-label="Get started by contacting MAT77"
                className="mt-3 block w-full text-center px-5 py-3 bg-[#1a5c2a] hover:bg-[#22782f] border border-[#2d7a3a] text-white text-sm font-medium tracking-wide rounded"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
