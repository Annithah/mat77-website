export const sectionPaths = {
  home: '/',
  about: '/about',
  services: '/services',
  partners: '/partners',
  contact: '/contact',
}

export function sectionFromPath(pathname) {
  if (pathname.startsWith('/about')) return 'about'
  if (pathname.startsWith('/services') || pathname.startsWith('/gateway')) return 'services'
  if (pathname.startsWith('/partners')) return 'partners'
  if (pathname.startsWith('/contact')) return 'contact'
  return 'home'
}

export function wingPath(wingId) {
  return wingId === 'south-north' ? '/services/south-north' : '/services/north-south'
}

export function servicePath(wingId, slug) {
  return wingId === 'south-north' ? `/services/south-north/${slug}` : `/services/${slug}`
}
