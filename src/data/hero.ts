/**
 * Digivora — Centralized Homepage Hero Data
 *
 * Replace with WordPress REST API data in Phase 16.
 */

import type { HeroContent } from '@/types'

export const heroContent: HeroContent = {
  eyebrow: 'INDEPENDENT DIGITAL SOLUTIONS STUDIO',
  heading: 'Build what comes next.',
  subheading: 'Design. Code. Growth.',
  description:
    'We turn complex ideas into powerful websites, digital experiences and intelligent business solutions.',
  primaryCta: {
    label: 'Start your project',
    href: '/quotation',
  },
  secondaryCta: {
    label: 'Explore services',
    href: '/services',
  },
  capabilities: [
    {
      id: 'strategy',
      label: 'Strategy',
      description: 'Product & digital roadmaps',
    },
    {
      id: 'design',
      label: 'Design',
      description: 'Brand & interface systems',
    },
    {
      id: 'engineering',
      label: 'Engineering',
      description: 'Web, software & AI workflows',
    },
    {
      id: 'growth',
      label: 'Growth',
      description: 'SEO & performance marketing',
    },
  ],
}
