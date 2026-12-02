import { list, mapFaq, mapPackage, mapPost, mapService, mapSettings, object, published, validSlug } from './cmsModel'
import type { Inquiry } from '@/types/inquiry'

type InquiryResult =
  | { ok: true; reference: string }
  | { ok: false; message: string; field?: string }

const inquiryFields = new Set([
  'name', 'email', 'phone', 'company', 'service', 'services', 'package', 'consent',
  'message', 'description', 'budget', 'timeline', 'date', 'time', 'timezone', 'topic',
])

export async function submitInquiry(inquiry: Inquiry, key: string, website: string): Promise<InquiryResult> {
  const signal = AbortSignal.timeout(12000)
  try {
    const response = await fetch(apiBase() + '/digivora/v1/inquiries', {
      method: 'POST',
      signal,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'Idempotency-Key': key },
      body: JSON.stringify({ ...inquiry, website }),
    })
    if (response.status === 429) {
      const retryAfter = Number(response.headers.get('Retry-After'))
      const wait = retryAfter > 0 ? ` about ${Math.ceil(retryAfter / 60)} min` : ' a few minutes'
      return { ok: false, message: `Too many requests. Please wait${wait} and retry. Your entries are still here.` }
    }

    if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Invalid inquiry response')
    const body = object(await response.json())
    if ((response.status === 200 || response.status === 201) &&
      typeof body.reference === 'string' && /^DV-[A-F0-9]{24}$/.test(body.reference)) {
      return { ok: true, reference: body.reference }
    }
    if (response.status === 422 && body.code === 'digivora_inquiry_validation') {
      const { field } = object(body.data)
      if (typeof field === 'string' && inquiryFields.has(field) && typeof body.message === 'string') {
        return { ok: false, field, message: body.message }
      }
      return { ok: false, message: 'Please review your details and try again.' }
    }
    if (response.status === 400 || response.status === 413 || response.status === 415) {
      return { ok: false, message: 'The inquiry could not be accepted. Your entries are still here.' }
    }
    if (response.status === 409) {
      return { ok: false, message: 'This attempt conflicts with an earlier submission. Review your details before submitting again.' }
    }
    if (response.status >= 500) {
      return { ok: false, message: 'The inquiry service is temporarily unavailable. Your entries are still here. Please retry.' }
    }
    throw new Error('Invalid inquiry response')
  } catch {
    return { ok: false, message: signal.aborted
      ? 'The inquiry service took too long to respond. Your entries are still here. Please retry.'
      : 'We could not confirm your inquiry. Your entries are still here. Please retry.' }
  }
}

function apiBase() {
  const input = import.meta.env.VITE_WP_API_URL?.trim() || '/cms-api'
  if (!input.startsWith('/') && !/^[a-z]+:\/\//i.test(input)) throw new Error('Invalid WordPress API base')
  const url = new URL(input, location.origin)
  if (url.search || url.hash || url.username || url.password || input.startsWith('//')
    || (input.startsWith('/') && url.origin !== location.origin)) throw new Error('Invalid WordPress API base')
  if (url.protocol !== 'https:' && (url.protocol !== 'http:' || (!import.meta.env.DEV && url.origin !== location.origin))) {
    throw new Error('A cross-origin production WordPress API must use HTTPS')
  }
  return url.href.replace(/\/+$/, '')
}

async function request(path: string, signal: AbortSignal) {
  // Redirects are disabled so public reads stay on the configured CMS endpoint.
  const response = await fetch(apiBase() + path, {
    signal,
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    headers: { Accept: 'application/json' },
  })
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('WordPress returned an invalid response')
  }
  const body: unknown = await response.json()
  return { response, body }
}

const pageSize = 50

async function collection(path: string, query: Record<string, string>, signal: AbortSignal): Promise<unknown[]> {
  const entries: unknown[] = []
  let pages = 1
  for (let page = 1; page <= pages; page++) {
    const params = new URLSearchParams({ status: 'publish', per_page: String(pageSize), page: String(page), ...query })
    const { response, body } = await request('/wp/v2/' + path + '?' + params, signal)
    const items = list(body, (item) => item)
    entries.push(...items)
    if (page === 1) {
      const total = response.headers.get('X-WP-TotalPages')
      if (total === null && items.length === pageSize) throw new Error('WordPress pagination headers are unavailable')
      pages = Number(total ?? 1)
      if (!Number.isSafeInteger(pages) || pages < 0 || (items.length && pages < 1)) throw new Error('Invalid WordPress pagination')
    }
  }
  return entries
}

const curated = { orderby: 'menu_order', order: 'asc' }
const summaryFields = 'id,slug,status,title,excerpt,link,date_gmt,meta,_links,_embedded'
const embeds = 'wp:term,author,wp:featuredmedia'

export const cmsApi = {
  services: async (signal: AbortSignal) =>
    published(await collection('services', { ...curated, _fields: 'id,slug,status,title,excerpt,content,meta' }, signal), mapService),
  packages: async (signal: AbortSignal) =>
    published(await collection('pricing-packages', { ...curated, _fields: 'id,slug,status,title,excerpt,meta' }, signal), mapPackage),
  faqs: async (signal: AbortSignal) =>
    published(await collection('faqs', { ...curated, _fields: 'id,slug,status,title,content,meta' }, signal), mapFaq),
  posts: async (signal: AbortSignal) =>
    published(await collection('posts', { _fields: summaryFields, _embed: embeds }, signal), mapPost),
  post: async (slug: string, signal: AbortSignal) => {
    if (!validSlug(slug)) return null
    const matches = await collection('posts', { slug: encodeURIComponent(slug).toLowerCase(), _fields: summaryFields + ',content', _embed: embeds }, signal)
    return published(matches, mapPost).find((post) => post.slug === slug) ?? null
  },
  settings: async (signal: AbortSignal) => mapSettings((await request('/digivora/v1/site', signal)).body),
}
