/**
 * Digivora — Process section content (CMS-ready)
 *
 * Replace with WordPress REST API calls in Phase 16.
 */

import type { ProcessSectionContent } from '@/types'

export const processSectionContent: ProcessSectionContent = {
  eyebrow: '03 / HOW WE WORK',
  title: 'A clear path from idea to launch.',
  description:
    'Four structured stages designed to keep requirements sharp, decisions transparent, and delivery predictable.',
  steps: [
    {
      id: 1,
      step: '01',
      title: 'Discovery',
      description:
        'We align on your goals, audience, technical requirements, and constraints before writing a single line of code.',
      icon: 'Search',
    },
    {
      id: 2,
      step: '02',
      title: 'Strategy & Design',
      description:
        'We map the architecture, user flows, and visual system—reviewing every detail with you for clarity and fit.',
      icon: 'Layers',
    },
    {
      id: 3,
      step: '03',
      title: 'Development',
      description:
        'We build in focused, testable increments with clean TypeScript, responsive layouts, and regular progress check-ins.',
      icon: 'Code2',
    },
    {
      id: 4,
      step: '04',
      title: 'Launch & Support',
      description:
        'We verify performance, accessibility, and deployment—then stay available for smooth handover and ongoing support.',
      icon: 'Rocket',
    },
  ],
  ctaLabel: 'Start a conversation',
  ctaHref: '/contact',
}
