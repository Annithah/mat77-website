const API_BASE = import.meta.env.VITE_API_URL || ''

export function mediaUrl(value) {
  if (!value) return ''
  if (/^(https?:|data:|blob:)/i.test(value)) return value
  if (value.startsWith('/library/') || value.startsWith('/photos/') || value.startsWith('/logo')) return value
  return `${API_BASE}${value}`
}
