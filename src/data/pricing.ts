/**
 * Digivora — Pricing & engagement packages (CMS-ready)
 *
 * Uses custom quotation-based pricing until fixed tiers are finalized.
 * Replace with WordPress REST API calls in Phase 16.
 */

import type { PricingPackage, PricingSectionContent } from '@/types'

export const pricingSectionContent: PricingSectionContent = {
  eyebrow: '04 / PRICING & SCOPE',
  title: 'Transparent quotes tailored to your scope.',
  description:
    'Every project has different requirements. We provide itemized, custom quotations based on your exact goals—never inflated bundles or hidden fees.',
  note: 'All engagements begin with a free discovery call and a written scope proposal before any commitment.',
}

export const pricingPageContent: PricingSectionContent = {
  ...pricingSectionContent,
  eyebrow: 'Project categories',
  description:
    'Each category is a starting point for a custom quote based on your goals, deliverables, and technical requirements.',
  note: 'Your written proposal sets out deliverables, exclusions, and the project timeline. We agree on the payment schedule and what is due at each milestone before work begins.',
}

export const pricingPackages: PricingPackage[] = [
  {
    id: 1,
    slug: 'website-solutions',
    name: 'Website Solutions',
    price: 'Custom Quote',
    billingCycle: 'custom',
    description:
      'High-performance marketing websites, landing pages, and brand-led digital presences built for clarity and speed.',
    features: [
      'Responsive UI aligned to your brand',
      'Clean, accessible frontend architecture',
      'Core on-page SEO & metadata setup',
      'Contact & lead inquiry integration',
      'Performance & cross-browser checks',
    ],
    isPopular: false,
    ctaLabel: 'Request a Quote',
    ctaHref: '/quotation?package=website-solutions',
  },
  {
    id: 2,
    slug: 'business-ecommerce-solutions',
    name: 'Business & E-commerce Solutions',
    price: 'Custom Quote',
    billingCycle: 'custom',
    description:
      'Scalable business portals, headless CMS websites, and online storefronts designed around your operational workflows.',
    features: [
      'Custom product or content architecture',
      'CMS or storefront management setup',
      'Payment, form, or CRM integrations',
      'Role-ready & maintainable codebase',
      'Milestone-based staging reviews',
    ],
    isPopular: false,
    ctaLabel: 'Request a Quote',
    ctaHref: '/quotation?package=business-ecommerce-solutions',
  },
  {
    id: 3,
    slug: 'custom-software-digital-solutions',
    name: 'Custom Software & Digital Solutions',
    price: 'Custom Quote',
    billingCycle: 'custom',
    description:
      'Tailored web applications, internal dashboards, AI workflow automation, and technical integrations.',
    features: [
      'Requirements & architecture planning',
      'Custom APIs, dashboards & automations',
      'Typed, modular TypeScript codebase',
      'Security & access-control best practices',
      'Agreed handover & post-launch support',
    ],
    isPopular: false,
    ctaLabel: 'Request a Quote',
    ctaHref: '/quotation?package=custom-software-digital-solutions',
  },
]
