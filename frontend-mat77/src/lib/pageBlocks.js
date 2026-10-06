export function parseJsonSetting(value, fallback) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value
  if (!value) return fallback
  try {
    const parsed = JSON.parse(value)
    return parsed && typeof parsed === 'object' ? parsed : fallback
  } catch {
    return fallback
  }
}

export function pickList(value, fallback) {
  return Array.isArray(value) && value.length ? value : fallback
}

export function pickText(value, fallback) {
  const text = String(value || '').trim()
  return text || fallback
}

export function firstAndRest(text, count = 1) {
  const parts = String(text || '')
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
  return {
    first: parts.slice(0, count).join('\n\n'),
    rest: parts.slice(count),
  }
}
