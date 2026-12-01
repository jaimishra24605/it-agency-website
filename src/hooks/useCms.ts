import { useMemo, useSyncExternalStore } from 'react'
import { cmsApi } from '@/lib/api'
import { ctaSectionContent } from '@/data/cta'
import { heroContent } from '@/data/hero'
import { headerCta, primaryNavItems } from '@/data/navigation'
import { brand } from '@/lib/brand'

export type CmsState<T> = {
  status: 'loading' | 'ready' | 'error'
  data: T | undefined
}

function resource<T>(load: (signal: AbortSignal) => Promise<T>) {
  let state: CmsState<T> = { status: 'loading', data: undefined }
  let request: AbortController | undefined
  const listeners = new Set<() => void>()

  function publish(next: CmsState<T>) {
    state = next
    listeners.forEach((listener) => listener())
  }

  function retry() {
    if (request || !listeners.size) return
    const active = new AbortController()
    request = active
    publish({ ...state, status: 'loading' })
    const timeout = AbortSignal.timeout(7000)
    void load(AbortSignal.any([active.signal, timeout])).then(
      (data) => {
        if (request !== active) return
        request = undefined
        publish({ status: 'ready', data })
      },
      () => {
        if (request !== active) return
        request = undefined
        publish({ ...state, status: 'error' })
      },
    )
  }

  return {
    retry,
    subscribe(listener: () => void) {
      if (!listeners.size) window.addEventListener('online', retry)
      listeners.add(listener)
      if (state.status === 'loading') queueMicrotask(retry)
      return () => {
        listeners.delete(listener)
        if (!listeners.size) window.removeEventListener('online', retry)
        // React Strict Mode re-subscribes before this task runs.
        setTimeout(() => {
          if (listeners.size || !request) return
          const abandoned = request
          request = undefined
          abandoned.abort()
        }, 0)
      }
    },
    snapshot: () => state,
  }
}

const subscribeDisabled = () => () => undefined

function useResource<T>(source: ReturnType<typeof resource<T>>, enabled = true) {
  return { ...useSyncExternalStore(enabled ? source.subscribe : subscribeDisabled, source.snapshot), retry: source.retry }
}

const services = resource(cmsApi.services)
const packages = resource(cmsApi.packages)
const faqs = resource(cmsApi.faqs)
const posts = resource(cmsApi.posts)
const settings = resource(cmsApi.settings)

export const useServices = () => useResource(services)
export const usePackages = (enabled = true) => useResource(packages, enabled)
export const useFaqs = () => useResource(faqs)
export const usePosts = () => useResource(posts)

export function usePost(slug: string) {
  const source = useMemo(() => resource((signal) => cmsApi.post(slug, signal)), [slug])
  return useResource(source)
}

export function useSite() {
  const { data } = useResource(settings)
  return useMemo(() => {
    const values = data ?? {}
    const navLabels = [values.navServices, values.navAbout, values.navPricing, values.navBlog, values.navContact]
    return {
      aboutDescription: values.aboutDescription ?? brand.description,
      contactEmail: values.contactEmail ?? brand.email,
      nav: primaryNavItems.map((item, index) => ({ ...item, label: navLabels[index] ?? item.label })),
      header: { label: values.headerLabel ?? headerCta.label, href: values.headerHref ?? headerCta.href },
      hero: {
        ...heroContent,
        primaryCta: { label: values.heroPrimaryLabel ?? heroContent.primaryCta.label, href: values.heroPrimaryHref ?? heroContent.primaryCta.href },
        secondaryCta: { label: values.heroSecondaryLabel ?? heroContent.secondaryCta.label, href: values.heroSecondaryHref ?? heroContent.secondaryCta.href },
      },
      cta: {
        heading: values.homeCtaHeading ?? ctaSectionContent.heading,
        description: values.homeCtaDescription ?? ctaSectionContent.description,
        buttonLabel: values.homeCtaLabel ?? ctaSectionContent.buttonLabel,
        buttonHref: values.homeCtaHref ?? ctaSectionContent.buttonHref,
      },
    }
  }, [data])
}
