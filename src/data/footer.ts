import { headerCta } from '@/data/navigation'
import { serviceHref } from '@/lib/cmsModel'
import { brand } from '@/lib/brand'
import type { FooterContent, NavItem, Service } from '@/types'

export function getFooterContent(
  services: readonly Service[],
  nav: readonly NavItem[],
  contactEmail: string,
  header: { label: string; href: string },
): FooterContent {
  const [mailbox, domain] = contactEmail.split('@')
  return {
    columns: [
      {
        title: 'Services',
        links: services.map(({ title, slug }) => ({ label: title, href: serviceHref(slug) })),
      },
      {
        title: 'Company',
        links: nav.filter(({ hasMegaMenu }) => !hasMegaMenu).map(({ label, href }) => ({ label, href })),
      },
      {
        title: 'Connect',
        links: [
          { label: contactEmail, href: `mailto:${encodeURIComponent(mailbox)}@${domain}`, external: true },
          { label: header.label === headerCta.label ? 'Get a quote' : header.label, href: header.href },
          { label: 'LinkedIn', href: brand.social.linkedin, external: true },
          { label: 'GitHub', href: brand.social.github, external: true },
        ],
      },
    ],
    legalNote: `© ${new Date().getFullYear()} ${brand.name}. All rights reserved.`,
  }
}
