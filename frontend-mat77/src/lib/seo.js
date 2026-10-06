export const BRAND = 'MAT77 Ltd.'
export const DEFAULT_ORIGIN = 'https://test.mattt77.com'
export const DEFAULT_TITLE = 'MAT77 Ltd. | Consultancy in East Africa and study pathways abroad'
export const DEFAULT_DESCRIPTION =
  'MAT77 Ltd. helps organisations in Uganda, Burundi and Rwanda with consultancy and sector work, and helps students with university, visa and travel pathways abroad.'
export const DEFAULT_KEYWORDS =
  'MAT77, MAT77 Ltd, consultancy East Africa, Uganda consultancy, study abroad Uganda, university applications, student visas, Wing North South, Wing South North, Rwanda, Burundi, Netherlands liaison'

export const pageMeta = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  '/about': {
    title: 'About MAT77 Ltd. | How we stay with the work',
    description:
      'MAT77 is one group with two doors: organisations that need a plan they can deliver, and people who need a path to study or work abroad. Offices in Uganda, Burundi, Rwanda and a Netherlands liaison desk.',
  },
  '/services': {
    title: 'MAT77 services | Wing North South and Wing South North',
    description:
      'Choose a MAT77 wing. North South covers consultancy, digital, finance, climate and infrastructure for organisations. South North covers university choice, applications, visas, travel and housing abroad.',
  },
  '/services/north-south': {
    title: 'Wing North South | Organisation consultancy and sector delivery',
    description:
      'MAT77 Wing North South supports companies, public bodies and programmes with consultancy, IT, finance, climate, infrastructure, real estate, engineering and other sector services in East Africa.',
  },
  '/services/south-north': {
    title: 'Wing South North | Study abroad, visas and travel support',
    description:
      'MAT77 Wing South North guides students, professionals and families through university selection, applications, visa support, travel, pre-departure briefing and accommodation abroad.',
  },
  '/partners': {
    title: 'Partners of MAT77 Ltd. | Sanlam Allianz, Bizicom, Enoveta',
    description:
      'Organisations MAT77 collaborates with on delivery, introductions and shared programmes, including Sanlam Allianz, Bizicom Group and Enoveta Inc.',
  },
  '/contact': {
    title: 'Contact MAT77 Ltd. | Uganda, Burundi, Rwanda, Netherlands',
    description:
      'Write to hello@mat77.com or call an office in Uganda, Burundi, Rwanda, or the Netherlands liaison desk. Name the wing you need and MAT77 will reply with the next step.',
  },
}

export function siteOrigin() {
  if (typeof window !== 'undefined' && window.location?.origin) {
    const host = window.location.hostname
    if (host && host !== 'localhost' && host !== '127.0.0.1') {
      return window.location.origin
    }
  }
  return DEFAULT_ORIGIN
}

export function absoluteUrl(path = '/') {
  const origin = siteOrigin()
  const clean = path.startsWith('/') ? path : `/${path}`
  if (clean === '/') return `${origin}/`
  return `${origin}${clean}`
}

export function formatTitle(title) {
  const value = String(title || '').trim()
  if (!value) return DEFAULT_TITLE
  if (value.includes('MAT77')) return value
  return `${value} | MAT77 Ltd.`
}

export function clipDescription(text, fallback = DEFAULT_DESCRIPTION) {
  const value = String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!value) return fallback
  return value.length > 160 ? `${value.slice(0, 157).trim()}...` : value
}
