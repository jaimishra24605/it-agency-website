/**
 * Digivora — Footer navigation & content (CMS-ready)
 *
 * Portfolio links remain hidden until genuine client projects are available.
 * Replace with WordPress REST API calls in Phase 16.
 */

import { brand } from '@/lib/brand'
import type { FooterContent } from '@/types'

export const footerContent: FooterContent = {
  columns: [
    {
      title: 'Services',
      links: [
        { label: 'Website Development', href: '/services/website-development' },
        { label: 'Digital Marketing', href: '/services/digital-marketing' },
        { label: 'SEO Services', href: '/services/seo-services' },
        { label: 'AI & Automation', href: '/services/ai-automation' },
        {
          label: 'Software & IT Solutions',
          href: '/services/software-it-solutions',
        },
      ],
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
        { label: 'Get a quote', href: '/contact' },
        { label: 'LinkedIn', href: brand.social.linkedin, external: true },
        { label: 'GitHub', href: brand.social.github, external: true },
      ],
    },
  ],
  legalNote: `© ${new Date().getFullYear()} ${brand.name}. All rights reserved.`,
}
