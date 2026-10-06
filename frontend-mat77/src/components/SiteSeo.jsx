import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import Seo from '@/components/Seo.jsx'
import { useSite } from '@/context/SiteData.jsx'
import { firstParagraph, slugify } from '@/lib/paragraphs.js'
import { BRAND, DEFAULT_DESCRIPTION, absoluteUrl, clipDescription, pageMeta } from '@/lib/seo.js'

export default function SiteSeo() {
  const location = useLocation()
  const { pages, services, gateway, settings, offices } = useSite()
  const path = location.pathname || '/'

  const resolved = useMemo(() => {
    const preset = pageMeta[path]
    if (preset) {
      return {
        title: preset.title,
        description: preset.description,
        noIndex: false,
        jsonLd: pageGraph(path, preset, { pages, settings, offices, services, gateway }),
      }
    }

    const south = path.match(/^\/services\/south-north\/([^/]+)$/)
    if (south) {
      const item = (gateway.support || []).find((entry) => slugify(entry.title) === south[1])
      if (item) {
        const description = clipDescription(firstParagraph(item.description))
        return {
          title: `${item.title} | Wing South North`,
          description,
          jsonLd: serviceGraph(path, item.title, description, 'Wing South North'),
        }
      }
    }

    const north = path.match(/^\/services\/([^/]+)$/)
    if (north && north[1] !== 'north-south' && north[1] !== 'south-north') {
      const item = (services || []).find((entry) => entry.slug === north[1])
      if (item) {
        const description = clipDescription(firstParagraph(item.body || item.description))
        return {
          title: `${item.name} | Wing North South`,
          description,
          jsonLd: serviceGraph(path, item.name, description, 'Wing North South'),
        }
      }
    }

    return {
      title: 'Page not found | MAT77 Ltd.',
      description: 'This page is not on the MAT77 website. Open Home, Services or Contact to continue.',
      noIndex: true,
    }
  }, [path, pages, services, gateway, settings, offices])

  return (
    <Seo
      title={resolved.title}
      description={resolved.description}
      path={path}
      noIndex={resolved.noIndex}
      jsonLd={resolved.jsonLd}
    />
  )
}

function organizationNode(settings, offices) {
  const origin = absoluteUrl('/')
  const email = settings.email || 'hello@mat77.com'
  const phones = (offices || []).map((office) => office.phone).filter(Boolean)
  return {
    '@type': 'Organization',
    '@id': `${origin}#organization`,
    name: settings.company_name || BRAND,
    legalName: settings.legal_name || 'MAT77 Ltd.',
    url: origin,
    logo: absoluteUrl('/logo.png'),
    email,
    telephone: phones[0],
    description: settings.tagline || DEFAULT_DESCRIPTION,
    areaServed: ['UG', 'BI', 'RW', 'NL'],
    address: (offices || []).map((office) => ({
      '@type': 'PostalAddress',
      addressCountry: office.country,
      addressLocality: office.label || office.country,
    })),
    contactPoint: (offices || []).map((office) => ({
      '@type': 'ContactPoint',
      telephone: office.phone,
      email: office.email || email,
      contactType: office.isLiaison ? 'customer support' : 'customer service',
      areaServed: office.country,
      availableLanguage: ['English'],
    })),
  }
}

function crumbName(title) {
  return String(title || '')
    .replace(' | MAT77 Ltd.', '')
    .replace(' | MAT77', '')
}

function pageCrumbs(path, presetTitle) {
  const crumbs = [{ name: 'Home', item: absoluteUrl('/') }]
  if (path === '/') return crumbs
  if (path.startsWith('/services')) {
    crumbs.push({ name: 'Services', item: absoluteUrl('/services') })
    if (path === '/services') return crumbs
    if (path === '/services/north-south' || path === '/services/south-north') {
      crumbs.push({ name: crumbName(presetTitle), item: absoluteUrl(path) })
      return crumbs
    }
  }
  crumbs.push({ name: crumbName(presetTitle), item: absoluteUrl(path) })
  return crumbs
}

function itemListNode(name, items) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  }
}

function pageGraph(path, preset, ctx) {
  const url = absoluteUrl(path)
  const crumbs = pageCrumbs(path, preset.title)
  const graph = [
    organizationNode(ctx.settings, ctx.offices),
    {
      '@type': 'WebSite',
      '@id': `${absoluteUrl('/')}#website`,
      url: absoluteUrl('/'),
      name: BRAND,
      inLanguage: 'en-GB',
      publisher: { '@id': `${absoluteUrl('/')}#organization` },
    },
    {
      '@type': path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: preset.title,
      description: preset.description,
      inLanguage: 'en-GB',
      isPartOf: { '@id': `${absoluteUrl('/')}#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.item,
      })),
    },
  ]

  if (path === '/services/north-south' && ctx.services?.length) {
    graph.push(
      itemListNode(
        'Wing North South services',
        ctx.services.map((item) => ({
          name: item.name,
          url: absoluteUrl(`/services/${item.slug}`),
        })),
      ),
    )
  }

  if (path === '/services/south-north' && ctx.gateway?.support?.length) {
    graph.push(
      itemListNode(
        'Wing South North services',
        ctx.gateway.support.map((item) => ({
          name: item.title,
          url: absoluteUrl(`/services/south-north/${slugify(item.title)}`),
        })),
      ),
    )
  }

  if (path === '/services') {
    graph.push(
      itemListNode('MAT77 service wings', [
        { name: 'Wing North South', url: absoluteUrl('/services/north-south') },
        { name: 'Wing South North', url: absoluteUrl('/services/south-north') },
      ]),
    )
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

function serviceGraph(path, name, description, wing) {
  const url = absoluteUrl(path)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name,
        description,
        provider: { '@type': 'Organization', name: BRAND, url: absoluteUrl('/') },
        areaServed: ['East Africa', 'Netherlands'],
        inLanguage: 'en-GB',
        serviceType: wing,
        url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Services', item: absoluteUrl('/services') },
          { '@type': 'ListItem', position: 3, name: wing, item: absoluteUrl(wing === 'Wing South North' ? '/services/south-north' : '/services/north-south') },
          { '@type': 'ListItem', position: 4, name, item: url },
        ],
      },
    ],
  }
}
