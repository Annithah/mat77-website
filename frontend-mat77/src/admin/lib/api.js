import { adminLoginPath } from '@/admin/host.js'

const TOKEN_KEY = 'mat77_access'
const REFRESH_KEY = 'mat77_refresh'
const API_BASE = import.meta.env.VITE_API_URL || ''

function apiUrl(path) {
  if (path.startsWith('http')) return path
  return `${API_BASE}${path}`
}

export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setSession(accessToken, refreshToken) {
  if (accessToken) localStorage.setItem(TOKEN_KEY, accessToken)
  if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken)
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

async function parseJson(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

async function request(path, { method = 'GET', body, headers, retry = true, redirectOn401 = true } = {}) {
  const token = getAccessToken()
  const response = await fetch(apiUrl(path), {
    method,
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (response.status === 401 && retry && !path.includes('/api/auth/login') && !path.includes('/api/auth/refresh')) {
    const hasSession = Boolean(token || localStorage.getItem(REFRESH_KEY))
    if (hasSession) {
      const refreshed = await refreshSession()
      if (refreshed) return request(path, { method, body, headers, retry: false, redirectOn401 })
    }
    clearSession()
    if (redirectOn401 && !window.location.pathname.endsWith('/login')) {
      window.location.assign(adminLoginPath())
    }
  }

  return response
}

async function refreshSession() {
  const refreshToken = localStorage.getItem(REFRESH_KEY)
  const response = await fetch(apiUrl('/api/auth/refresh'), {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(refreshToken ? { refreshToken } : {}),
  })
  const payload = await parseJson(response)
  if (!response.ok || !payload?.success) return false
  setSession(payload.data.accessToken, payload.data.refreshToken)
  return true
}

export async function api(path, options) {
  const response = await request(path, options)
  const payload = await parseJson(response)
  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.error?.message || `Request failed (${response.status})`)
  }
  return { data: payload?.data, meta: payload?.meta ?? {} }
}

export async function uploadFile(file) {
  const token = getAccessToken()
  const body = new FormData()
  body.append('file', file)
  const response = await fetch(apiUrl('/api/media'), {
    method: 'POST',
    credentials: 'include',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body,
  })
  const payload = await parseJson(response)
  if (!response.ok || payload?.success === false) {
    throw new Error(payload?.error?.message || 'Upload failed')
  }
  return payload.data
}

export async function downloadFile(path, filename) {
  const response = await request(path, { method: 'GET' })
  if (!response.ok) {
    const payload = await parseJson(response)
    throw new Error(payload?.error?.message || 'Unable to download file')
  }
  const blob = await response.blob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
