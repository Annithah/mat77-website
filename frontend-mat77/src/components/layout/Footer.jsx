import { Mail } from 'lucide-react'
import logo from '@/assets/logo.png'
import { sections } from '@/lib/scroll.js'
import { wings } from '@/lib/wings.js'
import { useSite } from '@/context/SiteData.jsx'
import { officeCountry } from '@/lib/utils.js'

export default function Footer() {
  const { settings, offices, goHomeSection, goToContact, openWing } = useSite()
  const brandLogo = settings.logo_url || logo
  const email = settings.email || 'hello@mat77.com'
  const company = settings.company_name || 'MAT77 Ltd.'

  return (
    <footer className="bg-[#020b05] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <button type="button" onClick={() => goHomeSection('home')} className="flex items-center gap-3 mb-5" aria-label="MAT77 home">
              <img src={brandLogo} alt={company} className="h-10 w-auto opacity-90" />
            </button>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              {settings.tagline || 'We help organisations deliver complex work, and help students and professionals take up study and career opportunities abroad.'}
            </p>
          </div>

          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-5">Explore</p>
            <nav className="space-y-3">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => goHomeSection(section.id)}
                  className="block text-white/55 hover:text-white text-sm tracking-wide transition-colors"
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-5">Services</p>
            <nav className="space-y-2.5">
              {wings.map((wing) => (
                <button
                  key={wing.id}
                  type="button"
                  onClick={() => openWing(wing.id)}
                  className="block text-white/55 hover:text-white text-sm tracking-wide transition-colors"
                >
                  {wing.name}
                </button>
              ))}
              <button type="button" onClick={() => goHomeSection('services')} className="block text-[#a8d5a2] text-sm tracking-wide mt-3">
                All services →
              </button>
            </nav>
          </div>

          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-5">Offices</p>
            <ul className="space-y-4">
              {offices.map((office) => (
                <li key={office.country}>
                  <p className="text-white/80 text-sm tracking-wide">{officeCountry(office)}</p>
                  <a href={`tel:${office.phone}`} className="text-[#a8d5a2] hover:text-white text-sm font-mono transition-colors">
                    {office.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[#6ab87a] text-xs font-semibold tracking-[0.28em] uppercase mb-5">Write to us</p>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-3 text-white/60 hover:text-[#a8d5a2] transition-colors group"
            >
              <span className="w-10 h-10 border border-white/10 group-hover:border-[#2d7a3a] flex items-center justify-center transition-colors">
                <Mail size={16} />
              </span>
              <span className="text-sm tracking-wide">{email}</span>
            </a>
            <button
              type="button"
              onClick={() => goToContact()}
              className="mt-8 block text-sm text-white/50 hover:text-white tracking-wide transition-colors"
            >
              Send a message →
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/25 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} {settings.legal_name || 'Mat77 Inc.'}. All rights reserved.
          </p>
          <p className="text-white/25 text-xs">
            Developed by{' '}
            <a href="https://www.enoveta.com" target="_blank" rel="noopener noreferrer" className="text-[#6ab87a] hover:text-[#a8d5a2] transition-colors">
              Enoveta Inc
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
