import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  BRAND,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  absoluteUrl,
  clipDescription,
  formatTitle,
  pageMeta,
} from '@/lib/seo.js'

function upsertMeta(attr, key, content) {
  if (!content) return
  let node = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!node) {
    node = document.createElement('meta')
    node.setAttribute(attr, key)
    document.head.appendChild(node)
  }
  node.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let node = document.head.querySelector(`link[rel="${rel}"]`)
  if (!node) {
    node = document.createElement('link')
    node.setAttribute('rel', rel)
    document.head.appendChild(node)
  }
  node.setAttribute('href', href)
}

function upsertJsonLd(data) {
  let node = document.getElementById('mat77-jsonld')
  if (!node) {
    node = document.createElement('script')
    node.id = 'mat77-jsonld'
    node.type = 'application/ld+json'
    document.head.appendChild(node)
  }
  node.textContent = JSON.stringify(data)
}

export default function Seo({
  title,
  description,
  path,
  image,
  noIndex = false,
  type = 'website',
  jsonLd,
}) {
  const location = useLocation()
  const route = path || location.pathname || '/'
  const preset = pageMeta[route] || {}
  const pageTitle = formatTitle(title || preset.title)
  const pageDescription = clipDescription(description || preset.description, DEFAULT_DESCRIPTION)
  const url = absoluteUrl(route)
  const ogImage = image || absoluteUrl('/logo.png')

  useEffect(() => {
    document.title = pageTitle
    upsertMeta('name', 'title', pageTitle)
    upsertMeta('name', 'description', pageDescription)
    upsertMeta('name', 'keywords', DEFAULT_KEYWORDS)
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', BRAND)
    upsertMeta('property', 'og:locale', 'en_GB')
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:title', pageTitle)
    upsertMeta('property', 'og:description', pageDescription)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('property', 'og:image:alt', `${BRAND} logo`)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', pageTitle)
    upsertMeta('name', 'twitter:description', pageDescription)
    upsertMeta('name', 'twitter:image', ogImage)
    upsertMeta('name', 'twitter:image:alt', `${BRAND} logo`)
    upsertLink('canonical', url)
    if (jsonLd) upsertJsonLd(jsonLd)
  }, [pageTitle, pageDescription, url, ogImage, noIndex, type, jsonLd])

  return null
}
