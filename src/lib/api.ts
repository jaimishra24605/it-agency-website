import { list, mapFaq, mapPackage, mapPost, mapService, mapSettings, published, validSlug } from './cmsModel'
import type { Inquiry } from '@/types/inquiry'

export async function submitInquiry(_inquiry: Inquiry) {
  return { status: 'unavailable' as const, message: 'Online submission is unavailable. Your request has not been sent or stored.' }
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
