/**
 * Digivora — Trust & delivery standards content (CMS-ready)
 *
 * Replace with WordPress REST API calls in Phase 16.
 */

import type { TrustSectionContent } from '@/types'

export const trustSectionContent: TrustSectionContent = {
  eyebrow: '05 / BUILT ON TRUST',
  title: 'Clarity at every stage of delivery.',
  description:
    'As a newly established agency, we earn trust through how we work—clear agreements, open communication, and code you fully own.',
  pillars: [
    {
      id: 'transparent-scope',
      title: 'Transparent Pricing & Scope',
      description:
        'You receive a clear breakdown of deliverables, timeline, and quotation upfront—so expectations stay aligned from day one.',
      icon: 'FileText',
    },
    {
      id: 'milestone-delivery',
      title: 'Milestone-Based Delivery',
      description:
        'Work is structured into reviewable stages, letting you inspect real progress and provide feedback before moving forward.',
      icon: 'GitCommitHorizontal',
    },
    {
      id: 'full-ownership',
      title: '100% Ownership',
      description:
        'Your source code, domain, content, and accounts belong to you—with clean documentation and zero vendor lock-in.',
      icon: 'KeyRound',
    },
    {
      id: 'post-launch-support',
      title: 'Agreed Post-Launch Support',
      description:
        'Every project includes a clearly defined handover and support window so your launch remains smooth and dependable.',
      icon: 'LifeBuoy',
    },
  ],
  ctaLabel: 'Request a custom quote',
  ctaHref: '/quotation',
}
