/**
 * Digivora — Footer navigation & content (CMS-ready)
 *
 * Portfolio links remain hidden until genuine client projects are available.
 * Replace with WordPress REST API calls in Phase 16.
 */

import { services } from '@/data/services'
import { brand } from '@/lib/brand'
import type { FooterContent } from '@/types'

export const footerContent: FooterContent = {
  columns: [
    {
      title: 'Services',
      links: services.map(({ title, slug }) => ({
        label: title,
        href: `/services/${slug}`,
      })),
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: brand.email, href: `mailto:${brand.email}`, external: true },
        { label: 'Get a quote', href: '/quotation' },
        { label: 'LinkedIn', href: brand.social.linkedin, external: true },
        { label: 'GitHub', href: brand.social.github, external: true },
      ],
    },
  ],
  legalNote: `© ${new Date().getFullYear()} ${brand.name}. All rights reserved.`,
}
