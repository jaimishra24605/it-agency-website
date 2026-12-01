/**
 * Digivora — Primary navigation configuration
 *
 * Shared between desktop Header (Phase 03) and mobile navigation (Phase 04).
 */

import type { NavItem } from '@/types'

export const primaryNavItems: NavItem[] = [
  { label: 'Services', href: '/services', hasMegaMenu: true },
  // Portfolio link hidden until genuine client projects are available
  { label: 'About', href: '/about' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const headerCta = {
  label: 'Get a Quote',
  href: '/quotation',
} as const
