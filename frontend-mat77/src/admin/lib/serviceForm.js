import { formatServiceBody, parseServicePage } from '@/lib/parseServicePage.js'
import { paragraphsFrom } from '@/lib/paragraphs.js'

function lines(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, '').trim())
    .filter(Boolean)
}

function faqsFromText(text) {
  const blocks = String(text || '')
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
  const items = []
  for (const block of blocks) {
    const match = block.match(/^Q:\s*(.+?)\s*(?:\n|$)\s*A:\s*([\s\S]+)$/i)
    if (match) {
      items.push({ q: match[1].trim(), a: match[2].trim() })
      continue
    }
    const parts = block.split('\n')
    if (parts.length >= 2) items.push({ q: parts[0].trim(), a: parts.slice(1).join(' ').trim() })
  }
  return items
}

export function bodyToFields(body) {
  const parsed = parseServicePage(body || '')
  return {
    intro: parsed.intro.join('\n\n'),
    essay: (parsed.essay || []).join('\n\n'),
    plain: (parsed.plain || []).join('\n\n'),
    looksLike: (parsed.looksLike || []).join('\n'),
    practice: (parsed.practice || []).join('\n'),
    who: parsed.who || '',
    process: (parsed.process || []).join('\n'),
    ready: (parsed.ready || []).join('\n'),
    timing: (parsed.timing || []).join('\n\n'),
    leave: parsed.leave || '',
    notDo: parsed.notDo || '',
    nextPage: parsed.nextPage || '',
    faqs: (parsed.faqs || []).map((item) => `Q: ${item.q}\nA: ${item.a}`).join('\n\n'),
  }
}

export function fieldsToBody(fields) {
  return formatServiceBody({
    intro: paragraphsFrom(fields.intro),
    essay: paragraphsFrom(fields.essay),
    plain: paragraphsFrom(fields.plain),
    looksLike: lines(fields.looksLike),
    practice: lines(fields.practice),
    who: String(fields.who || '').trim(),
    process: lines(fields.process),
    ready: lines(fields.ready),
    timing: paragraphsFrom(fields.timing),
    leave: String(fields.leave || '').trim(),
    notDo: String(fields.notDo || '').trim(),
    nextPage: String(fields.nextPage || '').trim(),
    faqs: faqsFromText(fields.faqs),
  })
}

export function emptyServiceForm(sortOrder = 99) {
  return serviceToForm({
    name: '',
    description: '',
    headline: '',
    body: '',
    highlights: '',
    icon: 'briefcase',
    imageUrl: '',
    isActive: true,
    sortOrder,
  })
}

export function serviceToForm(item) {
  return {
    id: item.id || null,
    name: item.name || '',
    slug: item.slug || '',
    description: item.description || '',
    headline: item.headline || '',
    highlights: item.highlights || '',
    icon: item.icon || 'briefcase',
    imageUrl: item.imageUrl || '',
    isActive: item.isActive !== false,
    sortOrder: item.sortOrder ?? 99,
    ...bodyToFields(item.body || ''),
  }
}

export function formToService(form) {
  return {
    id: form.id,
    name: form.name,
    description: form.description,
    headline: form.headline,
    highlights: form.highlights,
    icon: form.icon,
    imageUrl: form.imageUrl,
    isActive: form.isActive !== false,
    sortOrder: Number.isFinite(Number(form.sortOrder)) ? Number(form.sortOrder) : 99,
    body: fieldsToBody(form),
  }
}

export function emptyGatewayForm(kind = 'support', sortOrder = 99) {
  return gatewayToForm({
    kind,
    title: '',
    description: '',
    icon: kind === 'process' ? 'clipboard' : kind === 'why' ? 'badge' : 'file-text',
    imageUrl: '',
    stepNumber: kind === 'process' ? '01' : '',
    isActive: true,
    sortOrder,
  })
}

export function gatewayToForm(item) {
  const parsed = bodyToFields(item.description || '')
  const introParas = paragraphsFrom(parsed.intro)
  const isSupport = (item.kind || 'support') === 'support'
  return {
    id: item.id || null,
    kind: item.kind || 'support',
    title: item.title || '',
    card: isSupport ? introParas[0] || '' : '',
    icon: item.icon || 'file-text',
    imageUrl: item.imageUrl || '',
    stepNumber: item.stepNumber || '',
    isActive: item.isActive !== false,
    sortOrder: item.sortOrder ?? 99,
    ...parsed,
    intro: isSupport ? introParas.slice(1).join('\n\n') : parsed.intro,
  }
}

export function formToGateway(form) {
  if (form.kind !== 'support') {
    return {
      id: form.id,
      kind: form.kind,
      title: form.title,
      description: form.intro,
      icon: form.icon,
      imageUrl: form.imageUrl,
      stepNumber: form.stepNumber || null,
      isActive: form.isActive !== false,
      sortOrder: Number.isFinite(Number(form.sortOrder)) ? Number(form.sortOrder) : 99,
    }
  }
  const intro = [form.card, form.intro].filter((part) => String(part || '').trim()).join('\n\n')
  return {
    id: form.id,
    kind: form.kind,
    title: form.title,
    description: fieldsToBody({ ...form, intro }),
    icon: form.icon,
    imageUrl: form.imageUrl,
    stepNumber: form.stepNumber || null,
    isActive: form.isActive !== false,
    sortOrder: Number.isFinite(Number(form.sortOrder)) ? Number(form.sortOrder) : 99,
  }
}
