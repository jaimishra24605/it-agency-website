/**
 * Digivora — About section content (CMS-ready)
 *
 * Replace with WordPress REST API calls in Phase 16.
 */

import { brand } from '@/lib/brand'
import type { AboutSectionContent } from '@/types'

export const aboutMission =
  'Our mission is to help founders and growing businesses build dependable digital products that serve their customers and are easy for their teams to maintain.'

export const aboutSectionContent: AboutSectionContent = {
  eyebrow: '02 / ABOUT DIGIVORA',
  title: `${brand.tagline} Built on clarity and craft.`,
  lead: `${brand.name} is a newly established IT and digital solutions agency focused on building thoughtful, dependable digital products from the ground up.`,
  description:
    'We partner closely with founders and growing businesses—listening carefully to your requirements, communicating openly at every milestone, and writing clean, maintainable code.',
  pillars: [
    {
      id: 'design-code-growth',
      title: 'Design. Code. Growth.',
      description:
        'Every interface, architecture choice, and launch plan is aligned around measurable business utility—not surface polish alone.',
      icon: 'Compass',
    },
    {
      id: 'engineering-quality',
      title: 'Engineering Quality',
      description:
        'Accessible, performant, and maintainable foundations built with modern web standards from day one.',
      icon: 'Code2',
    },
    {
      id: 'transparent-process',
      title: 'Full Transparency',
      description:
        'Clear scope, honest timelines, and direct visibility into progress with zero hidden complexity.',
      icon: 'ShieldCheck',
    },
    {
      id: 'reliable-communication',
      title: 'Reliable Communication',
      description:
        'Responsive, structured collaboration so you always know what is being built, why, and what comes next.',
      icon: 'MessageSquare',
    },
  ],
  ctaLabel: 'Discuss your project',
  ctaHref: '/contact',
}
