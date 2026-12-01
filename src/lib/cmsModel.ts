import type { BlogContentBlock, BlogPost, DetailedService, FAQ, PricingPackage, SiteSettings } from '@/types'

export function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected a CMS object')
  return value as Record<string, unknown>
}

export function list<T>(value: unknown, map: (item: unknown, index: number) => T): T[] {
  if (!Array.isArray(value)) throw new Error('Expected a CMS list')
  return value.map(map)
}

function text(value: unknown): string {
  if (typeof value !== 'string') throw new Error('Expected CMS text')
  return value.trim()
}

function integer(value: unknown, min: number): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < min) throw new Error('Invalid CMS number')
  return value
}

function html(value: string) {
  const template = document.createElement('template')
  template.innerHTML = value
  template.content.querySelectorAll('script,style,iframe,object,embed,template,svg,math,form,noscript').forEach((node) => node.remove())
  return template.content
}

function rendered(value: unknown) {
  return text(object(value).rendered)
}

function plain(fragment: string) {
  const content = html(fragment)
  content.querySelectorAll('br,p,li,div,h1,h2,h3,h4,h5,h6').forEach((node) => node.after(' '))
  return (content.textContent ?? '').replace(/\s+/g, ' ').trim()
}

export function validSlug(slug: string) {
  return /^[\p{L}\p{M}\p{N}_-]+$/u.test(slug) && slug.length <= 200
}

function slugFromWordPress(value: unknown) {
  const slug = decodeURIComponent(text(value))
  if (!validSlug(slug)) throw new Error('Invalid CMS slug')
  return slug
}

export function serviceHref(slug: string) {
  return '/services/' + encodeURIComponent(slug)
}

const sitePaths = new Set(['/', '/services', '/about', '/pricing', '/blog', '/contact', '/quotation', '/consultation'])

function localHref(input: string) {
  const unsafe = Array.from(input).some((character) => character.charCodeAt(0) <= 32 || character.charCodeAt(0) === 127)
  if (!input.startsWith('/') || input.startsWith('//') || input.includes('\\') || unsafe) return
  const url = new URL(input, location.origin)
  if (url.origin === location.origin && sitePaths.has(url.pathname)) return url
}

function webHref(input: string, base?: string) {
  if (!input.trim()) return
  try {
    const url = new URL(input, base)
    if (url.username || url.password) return
    if (url.protocol === 'https:' || (url.protocol === 'http:' && (import.meta.env.DEV || location.protocol === 'http:'))) {
      return url.href
    }
  } catch {
    return
  }
}

const richTags = new Map([
  ['P', 'p'], ['H1', 'h2'], ['H2', 'h2'], ['H3', 'h3'], ['H4', 'h4'], ['H5', 'h5'], ['H6', 'h6'],
  ['UL', 'ul'], ['OL', 'ol'], ['LI', 'li'], ['BLOCKQUOTE', 'blockquote'], ['PRE', 'pre'], ['CODE', 'code'],
  ['STRONG', 'strong'], ['B', 'strong'], ['EM', 'em'], ['I', 'em'], ['BR', 'br'], ['HR', 'hr'],
  ['FIGURE', 'figure'], ['FIGCAPTION', 'figcaption'],
] as const)

function richContent(markup: string, base?: string): BlogContentBlock[] {
  function read(node: Node): BlogContentBlock[] {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ? [{ type: 'text', text: node.textContent }] : []
    if (!(node instanceof HTMLElement)) return []
    const children = Array.from(node.childNodes).flatMap(read)
    if (node.tagName === 'A') {
      const href = webHref(node.getAttribute('href') || '', base)
      return href ? [{ type: 'link', href, children }] : children
    }
    if (node.tagName === 'IMG') {
      const source = node.getAttribute('src')
      const src = source && webHref(source, base)
      if (!src) return []
      const dimension = (name: string) => {
        const value = Number(node.getAttribute(name))
        return Number.isSafeInteger(value) && value > 0 && value <= 10000 ? value : undefined
      }
      return [{ type: 'image', src, alt: node.getAttribute('alt') ?? '', width: dimension('width'), height: dimension('height') }]
    }
    const tag = richTags.get(node.tagName as Parameters<typeof richTags.get>[0])
    return tag ? [{ type: 'element', tag, children }] : children
  }
  return Array.from(html(markup).childNodes).flatMap(read).filter((node) => node.type !== 'text' || node.text.trim())
}

export function published<T>(source: unknown, map: (item: Record<string, unknown>) => T) {
  return list(source, object).filter((entry) => {
    if (text(entry.status) !== 'publish') return false
    return ![entry.content, entry.excerpt].some((field) => field !== undefined && object(field).protected === true)
  }).map(map)
}

function heading(entry: Record<string, unknown>) {
  const title = plain(rendered(entry.title))
  if (!title) throw new Error('Missing CMS title')
  return { id: integer(entry.id, 1), slug: slugFromWordPress(entry.slug), title }
}

export function mapService(entry: Record<string, unknown>): DetailedService {
  const meta = object(entry.meta)
  return {
    ...heading(entry),
    excerpt: plain(rendered(entry.excerpt)),
    icon: text(meta.icon),
    category: text(meta.category),
    details: {
      overview: plain(rendered(entry.content)),
      deliverables: list(meta.deliverables, text),
      benefits: list(meta.benefits, text),
      process: list(meta.process, (item) => {
        const step = object(item)
        return { title: text(step.title), description: text(step.description) }
      }),
      faqs: list(meta.faqs, (item, index) => {
        const faq = object(item)
        return { id: index + 1, question: text(faq.question), answer: text(faq.answer) }
      }),
    },
  }
}

export function mapPackage(entry: Record<string, unknown>): PricingPackage {
  const meta = object(entry.meta)
  const { id, slug, title } = heading(entry)
  const billingCycle = text(meta.billingCycle)
  if (!['custom', 'monthly', 'one-time'].includes(billingCycle) || typeof meta.isPopular !== 'boolean') {
    throw new Error('Invalid pricing metadata')
  }
  const link = localHref(text(meta.ctaHref)) ?? new URL('/quotation', location.origin)
  if (link.pathname === '/quotation' || link.pathname === '/contact') link.searchParams.set('package', slug)
  return {
    id, slug, name: title,
    price: text(meta.price),
    billingCycle: billingCycle as PricingPackage['billingCycle'],
    description: plain(rendered(entry.excerpt)),
    features: list(meta.features, text),
    isPopular: meta.isPopular,
    ctaLabel: text(meta.ctaLabel) || 'Request a Quote',
    ctaHref: link.pathname + link.search + link.hash,
  }
}

export function mapFaq(entry: Record<string, unknown>): FAQ {
  const { id, title } = heading(entry)
  return { id, question: title, answer: plain(rendered(entry.content)), category: text(object(entry.meta).category) || undefined }
}

function embeddedRecords(value: unknown): Record<string, unknown>[] {
  if (!Array.isArray(value)) return []
  return (value as unknown[]).filter((item): item is Record<string, unknown> =>
    !!item && typeof item === 'object' && !Array.isArray(item))
}

export function mapPost(entry: Record<string, unknown>): BlogPost {
  const item = heading(entry)
  const publishedAt = text(entry.date_gmt)
  const publishedDate = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z)?$/.test(publishedAt)
    ? new Date(publishedAt.endsWith('Z') ? publishedAt : publishedAt + 'Z')
    : new Date(NaN)
  if (!Number.isFinite(publishedDate.getTime())) throw new Error('Invalid publication date')

  const embedded = entry._embedded === undefined ? {} : object(entry._embedded)
  const [author] = embeddedRecords(embedded.author)
  const termGroups = Array.isArray(embedded['wp:term']) ? (embedded['wp:term'] as unknown[]) : []
  const firstCategory = termGroups.flatMap(embeddedRecords).find((term) => term.taxonomy === 'category')
  const [media] = embeddedRecords(embedded['wp:featuredmedia'])
  const permalink = entry.link === undefined ? undefined : webHref(text(entry.link))
  const excerpt = plain(rendered(entry.excerpt))
  const body = entry.content === undefined ? '' : rendered(entry.content)
  const minutes = integer(object(entry.meta).readingTime, 0)
  const articleText = body && plain(body)
  return {
    ...item,
    publishedAt: publishedDate.toISOString(),
    excerpt,
    category: typeof firstCategory?.name === 'string' ? plain(firstCategory.name) : '',
    author: author && typeof author.name === 'string' ? plain(author.name) : '',
    coverImage: media && typeof media.source_url === 'string' ? webHref(media.source_url, permalink) ?? '' : '',
    readingTime: minutes || (articleText ? Math.ceil(articleText.split(/\s+/).length / 200) : 0),
    content: richContent(body, permalink),
  }
}

export function mapSettings(value: unknown): SiteSettings {
  const input = object(value)
  const result: SiteSettings = {}
  const keys = [
    'aboutDescription', 'contactEmail', 'navServices', 'navAbout', 'navPricing', 'navBlog', 'navContact',
    'headerLabel', 'headerHref', 'heroPrimaryLabel', 'heroPrimaryHref', 'heroSecondaryLabel', 'heroSecondaryHref',
    'homeCtaHeading', 'homeCtaDescription', 'homeCtaLabel', 'homeCtaHref',
  ] as const satisfies readonly (keyof SiteSettings)[]
  for (const key of keys) {
    if (input[key] === undefined) continue
    const setting = text(input[key])
    if (!setting) continue
    if (key === 'contactEmail' && !/^[a-zA-Z0-9.!#$%&'*+/=?^_^{|}~-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(setting)) continue
    if (key.endsWith('Href') && !localHref(setting)) continue
    result[key] = setting
  }
  return result
}
