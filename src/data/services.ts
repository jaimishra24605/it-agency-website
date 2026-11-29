/**
 * Digivora — Temporary mock service data
 *
 * Replace with WordPress REST API calls in Phase 16.
 */

import type { Service, ServicesSectionContent } from '@/types'

export const servicesSectionContent: ServicesSectionContent = {
  eyebrow: '01 / WHAT WE DO',
  title: 'Six disciplines. One connected vision.',
  description:
    'From strategy and design to engineering, AI automation, and growth — every discipline works together under one roof.',
  ctaLabel: 'Explore all services',
  ctaHref: '/services',
}

export const services: Service[] = [
  {
    id: 1,
    slug: 'website-development',
    title: 'Website Development',
    excerpt:
      'High-performance, responsive websites and web applications built for growth.',
    icon: 'Globe',
    category: 'website-development',
  },
  {
    id: 2,
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    excerpt:
      'Data-driven campaigns that expand reach, generate leads and drive revenue.',
    icon: 'TrendingUp',
    category: 'digital-marketing',
  },
  {
    id: 3,
    slug: 'seo-services',
    title: 'SEO Services',
    excerpt:
      'Technical SEO, content strategy and authority-building that rank you above the competition.',
    icon: 'Search',
    category: 'seo-services',
  },
  {
    id: 4,
    slug: 'ai-automation',
    title: 'AI & Automation',
    excerpt:
      'Intelligent workflows and AI integrations that eliminate repetitive work and unlock scale.',
    icon: 'Cpu',
    category: 'ai-automation',
  },
  {
    id: 5,
    slug: 'graphic-design-branding',
    title: 'Graphic Design & Branding',
    excerpt:
      'Distinctive visual identities and brand systems that make a lasting first impression.',
    icon: 'Palette',
    category: 'graphic-design-branding',
  },
  {
    id: 6,
    slug: 'software-it-solutions',
    title: 'Software & IT Solutions',
    excerpt:
      'Custom software, system integrations and IT infrastructure tailored to your business.',
    icon: 'Code2',
    category: 'software-it-solutions',
  },
]
