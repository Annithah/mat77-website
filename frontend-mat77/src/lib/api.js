import { fallbackSite } from '@/lib/fallbackSite.js'
import seed from '@/lib/serviceSeed.json'

const API_BASE = import.meta.env.VITE_API_URL || ''

const northByName = Object.fromEntries((seed.north || []).map((item) => [item.name, item]))
const southByTitle = Object.fromEntries((seed.south || []).map((item) => [item.title, item]))

function enrichSite(site) {
  const services = (site?.services || []).map((item) => {
    const extra = northByName[item.name]
    if (!extra) return item
    const body = String(item.body || '')
    const description = String(item.description || '')
    const highlights = String(item.highlights || '')
    const headline = String(item.headline || '')
    return {
      ...item,
      description: description.length >= 180 ? description : extra.description,
      body: body.length >= 500 ? body : extra.body,
      headline: headline && headline !== item.name ? headline : extra.headline,
      highlights: highlights.length > 20 ? highlights : extra.highlights,
    }
  })

  const support = (site?.gateway?.support || []).map((item) => {
    const extra = southByTitle[item.title]
    if (!extra) return item
    const description = String(item.description || '')
    return {
      ...item,
      description: description.length >= 500 ? description : extra.description,
      highlights: item.highlights || extra.highlights || '',
    }
  })

  return {
    ...site,
    services,
    gateway: {
      ...(site?.gateway || { process: [], why: [] }),
      support,
    },
  }
}

async function readJson(response) {
  const text = await response.text()
  const contentType = response.headers.get('content-type') || ''
  const looksLikeHtml = text.trim().startsWith('<') || !contentType.includes('application/json')
  if (looksLikeHtml) {
    throw new Error('The website API is not connected yet.')
  }
  try {
    return JSON.parse(text)
  } catch {
    throw new Error('The website API is not connected yet.')
  }
}

export async function fetchSite() {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
  const timer = controller ? window.setTimeout(() => controller.abort(), 2500) : null
  try {
    const response = await fetch(`${API_BASE}/api/public/site`, controller ? { signal: controller.signal } : undefined)
    const payload = await readJson(response)
    if (!response.ok || !payload.success) {
      throw new Error(payload?.error?.message || 'Unable to load site content')
    }
    return enrichSite(payload.data)
  } catch {
    return enrichSite(fallbackSite)
  } finally {
    if (timer) window.clearTimeout(timer)
  }
}

export async function sendInquiry(body) {
  try {
    const response = await fetch(`${API_BASE}/api/public/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const payload = await readJson(response)
    if (!response.ok || !payload.success) {
      throw new Error(payload?.error?.message || 'Unable to send your message right now.')
    }
    return payload.data
  } catch (error) {
    if (error instanceof Error && error.message.includes('not connected')) {
      throw new Error('Please email hello@mat77.com until the contact form is connected.')
    }
    throw error
  }
}

export async function askAssistant({ message, history = [], conversationId, pagePath }) {
  try {
    const response = await fetch(`${API_BASE}/api/public/assistant`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history, conversationId, pagePath }),
    })
    const payload = await readJson(response)
    if (response.status === 429) {
      throw new Error(payload?.error?.message || 'Too many questions right now. Please wait a few minutes.')
    }
    if (!response.ok || !payload.success) {
      throw new Error(payload?.error?.message || 'Matt could not answer just now. Please try again.')
    }
    return payload.data
  } catch (error) {
    if (error instanceof Error && error.message.includes('not connected')) {
      throw new Error('Matt is not connected to the API yet. Please use the Contact page, or email hello@mat77.com.')
    }
    throw error
  }
}
