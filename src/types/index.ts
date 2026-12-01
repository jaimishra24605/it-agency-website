/**
 * Digivora — Shared TypeScript types
 *
 * Keep all shared domain types here.
 * Page-specific types may live alongside their page component.
 */

export interface Service {
  id: number
  slug: string
  title: string
  excerpt: string
  icon: string
  category: string
}

export interface ServiceDetails {
  overview: string
  deliverables: string[]
  benefits: string[]
  process: Pick<ProcessStep, 'title' | 'description'>[]
  faqs: FAQ[]
}

export interface DetailedService extends Service {
  details: ServiceDetails
}

export interface Project {
  id: number
  slug: string
  title: string
  excerpt: string
  coverImage: string
  category: string
  tags: string[]
  isDemo: boolean
}

export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  coverImage: string
  publishedAt: string
  author: string
  category: string
  readingTime: number
  content: BlogContentBlock[]
}

export type BlogContentBlock =
  | { type: 'text'; text: string }
  | { type: 'element'; tag: BlogTag; children: BlogContentBlock[] }
  | { type: 'link'; href: string; children: BlogContentBlock[] }
  | { type: 'image'; src: string; alt: string; width?: number; height?: number }

type BlogTag = 'p' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'ul' | 'ol' | 'li' | 'blockquote'
  | 'pre' | 'code' | 'strong' | 'em' | 'br' | 'hr' | 'figure' | 'figcaption'

export interface SiteSettings {
  aboutDescription?: string
  contactEmail?: string
  navServices?: string
  navAbout?: string
  navPricing?: string
  navBlog?: string
  navContact?: string
  headerLabel?: string
  headerHref?: string
  heroPrimaryLabel?: string
  heroPrimaryHref?: string
  heroSecondaryLabel?: string
  heroSecondaryHref?: string
  homeCtaHeading?: string
  homeCtaDescription?: string
  homeCtaLabel?: string
  homeCtaHref?: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  quote: string
  rating: number
  avatarUrl?: string
}

export interface FAQ {
  id: number
  question: string
  answer: string
  category?: string
}

export interface PricingPackage {
  id: number
  slug: string
  name: string
  price: string
  billingCycle: 'monthly' | 'one-time' | 'custom'
  description: string
  features: string[]
  isPopular: boolean
  ctaLabel: string
  ctaHref: string
}

export interface NavItem {
  label: string
  href: string
  hasMegaMenu?: boolean
}

export interface CapabilityItem {
  id: string
  label: string
  description: string
}

export interface HeroContent {
  eyebrow: string
  heading: string
  subheading: string
  description: string
  primaryCta: {
    label: string
    href: string
  }
  secondaryCta: {
    label: string
    href: string
  }
  capabilities: CapabilityItem[]
}

export interface ServicesSectionContent {
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export interface PortfolioSectionContent {
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export interface AboutPillar {
  id: string
  title: string
  description: string
  icon: 'Compass' | 'Code2' | 'ShieldCheck' | 'MessageSquare'
}

export interface AboutSectionContent {
  eyebrow: string
  title: string
  lead: string
  description: string
  pillars: AboutPillar[]
  ctaLabel: string
  ctaHref: string
}

export interface ProcessStep {
  id: number
  step: string
  title: string
  description: string
  icon: 'Search' | 'Layers' | 'Code2' | 'Rocket'
}

export interface ProcessSectionContent {
  eyebrow: string
  title: string
  description: string
  steps: ProcessStep[]
  ctaLabel: string
  ctaHref: string
}

export interface PricingSectionContent {
  eyebrow: string
  title: string
  description: string
  note: string
}

export interface TrustPillar {
  id: string
  title: string
  description: string
  icon: 'FileText' | 'GitCommitHorizontal' | 'KeyRound' | 'LifeBuoy'
}

export interface TrustSectionContent {
  eyebrow: string
  title: string
  description: string
  pillars: TrustPillar[]
  ctaLabel: string
  ctaHref: string
}

export interface FAQSectionContent {
  eyebrow: string
  title: string
  description: string
}

export interface CTASectionContent {
  heading: string
  description: string
  buttonLabel: string
  buttonHref: string
}

export interface FooterLink {
  label: string
  href: string
  external?: boolean
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface FooterContent {
  columns: FooterColumn[]
  legalNote: string
}
