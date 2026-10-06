export const sections = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'services', label: 'Services', menu: 'services', to: '/services' },
  { id: 'partners', label: 'Partners', to: '/partners' },
  { id: 'contact', label: 'Contact', to: '/contact' },
]

export function scrollToSection(id) {
  const element = document.getElementById(id)
  if (!element) return
  const top = element.getBoundingClientRect().top + window.scrollY - 80
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
}
