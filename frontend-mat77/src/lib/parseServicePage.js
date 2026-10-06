const HEADINGS = [
  ['essay', /^the work in detail$|^in detail$/i],
  ['plain', /^in plain terms$/i],
  ['looksLike', /^what this looks like$/i],
  ['practice', /^what we actually do$/i],
  ['who', /^who it is for$/i],
  ['process', /^how the work runs$/i],
  ['ready', /^what you should have ready$|^what to have ready$|^what you need to have ready$/i],
  ['timing', /^time, cost and how we start$|^time and cost$/i],
  ['leave', /^what you leave with$/i],
  ['notDo', /^what we will not (do|promise)$/i],
  ['nextPage', /^when to open another page$/i],
  ['faqs', /^questions we hear$|^faqs?$/i],
]

function headingKey(line) {
  const text = String(line || '')
    .replace(/^#+\s*/, '')
    .replace(/:$/, '')
    .trim()
  for (const [key, pattern] of HEADINGS) {
    if (pattern.test(text)) return key
  }
  return null
}

function listItems(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)]|0?\d+\.)\s*/, '').trim())
    .filter(Boolean)
}

function faqItems(text) {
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
    const lines = block.split('\n')
    if (lines.length >= 2) items.push({ q: lines[0].trim(), a: lines.slice(1).join(' ').trim() })
  }
  return items
}

export function formatServiceBody(page) {
  return [
    (page.intro || []).join('\n\n'),
    page.essay?.length ? `The work in detail\n\n${page.essay.join('\n\n')}` : '',
    page.plain?.length ? `In plain terms\n\n${page.plain.join('\n\n')}` : '',
    page.looksLike?.length
      ? `What this looks like\n\n${page.looksLike.map((item) => `- ${item}`).join('\n')}`
      : '',
    page.practice?.length
      ? `What we actually do\n\n${page.practice.map((item) => `- ${item}`).join('\n')}`
      : '',
    page.who ? `Who it is for\n\n${page.who}` : '',
    page.process?.length
      ? `How the work runs\n\n${page.process.map((step, index) => `${String(index + 1).padStart(2, '0')}. ${step}`).join('\n')}`
      : '',
    page.ready?.length
      ? `What you should have ready\n\n${page.ready.map((item) => `- ${item}`).join('\n')}`
      : '',
    page.timing?.length ? `Time, cost and how we start\n\n${page.timing.join('\n\n')}` : '',
    page.leave ? `What you leave with\n\n${page.leave}` : '',
    page.notDo ? `What we will not do\n\n${page.notDo}` : '',
    page.nextPage ? `When to open another page\n\n${page.nextPage}` : '',
    page.faqs?.length
      ? `Questions we hear\n\n${page.faqs.map((item) => `Q: ${item.q}\nA: ${item.a}`).join('\n\n')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n\n')
}

export function parseServicePage(text, extra = {}) {
  const source = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const lines = source.split('\n')
  const buckets = {
    intro: [],
    essay: [],
    plain: [],
    looksLike: [],
    practice: [],
    who: [],
    process: [],
    ready: [],
    timing: [],
    leave: [],
    notDo: [],
    nextPage: [],
    faqs: [],
  }
  let current = 'intro'

  for (const line of lines) {
    const key = headingKey(line)
    if (key) {
      current = key
      continue
    }
    buckets[current].push(line)
  }

  const join = (key) => buckets[key].join('\n').trim()
  const intro = join('intro')
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)
  const who = join('who') || extra.who || ''
  const process = listItems(join('process'))
  const ready = listItems(join('ready'))
  const leave = join('leave') || extra.leave || ''
  const notDo = join('notDo') || extra.notDo || ''
  const nextPage = join('nextPage') || extra.nextPage || ''
  const faqs = faqItems(join('faqs'))
  const paras = (key, fallback) => {
    const value = join(key)
      .split(/\n{2,}/)
      .map((part) => part.trim())
      .filter(Boolean)
    return value.length ? value : fallback || []
  }
  const plain = paras('plain', extra.plain)
  const essay = paras('essay', extra.essay)
  const timing = paras('timing', extra.timing)
  const looksLike = listItems(join('looksLike'))
  const practice = listItems(join('practice'))

  return {
    intro: intro.length ? intro : [],
    essay,
    plain,
    looksLike: looksLike.length ? looksLike : extra.looksLike || [],
    practice: practice.length ? practice : extra.practice || [],
    who,
    process: process.length ? process : extra.process || [],
    ready: ready.length ? ready : extra.need || extra.ready || [],
    timing,
    leave,
    notDo,
    nextPage,
    faqs: faqs.length ? faqs : extra.faqs || [],
  }
}
