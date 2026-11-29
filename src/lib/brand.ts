/**
 * Digivora — Centralized Brand Configuration
 *
 * All brand-specific values live here so they can be replaced
 * in a single file when the brand name changes in the future.
 */

export const brand = {
  name: 'Digivora',
  tagline: 'Design. Code. Growth.',
  description:
    'A premium IT & Digital Solutions Agency delivering websites, digital marketing, SEO, AI automation, branding, and custom software.',
  url: 'https://digivora.com', // update before launch
  email: 'hello@digivora.com',
  phone: '+91 00000 00000',
  address: 'India',
  social: {
    twitter: 'https://twitter.com/digivora',
    linkedin: 'https://linkedin.com/company/digivora',
    instagram: 'https://instagram.com/digivora',
    github: 'https://github.com/digivora',
  },
} as const

export type Brand = typeof brand
