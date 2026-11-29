import { ArrowRight, Check, Layers, Palette, Zap } from 'lucide-react'
import { Button, Container, Section, SectionHeading } from '@/components'
import { brand } from '@/lib/brand'

/**
 * HomePage — Phase 02: Design System Preview
 *
 * Demonstrates all reusable design system components and tokens.
 * This page will be replaced with the production homepage in Phases 05–10.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col">

      {/* ── Hero strip ─────────────────────────────────────── */}
      <Section
        background="primary"
        spacing="default"
        aria-label="Project status"
      >
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-pill border border-brand-border bg-brand-surface px-4 py-1.5 text-sm text-brand-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent animate-pulse-soft" />
            Phase 04 Complete — Responsive Mobile Navigation
          </span>

          {/* Wordmark */}
          <h1 className="text-5xl font-bold tracking-tight text-brand-text md:text-6xl lg:text-7xl">
            {brand.name}
          </h1>

          {/* Tagline */}
          <p className="text-xl font-medium text-brand-accent">
            {brand.tagline}
          </p>

          {/* Description */}
          <p className="max-w-lg text-body-lg leading-relaxed text-brand-muted">
            {brand.description}
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" size="lg">
              Get Started <ArrowRight size={18} />
            </Button>
            <Button variant="outline" size="lg">
              View Services
            </Button>
          </div>
        </div>
      </Section>

      {/* ── Divider ────────────────────────────────────────── */}
      <div className="divider" />

      {/* ── Color Tokens ───────────────────────────────────── */}
      <Section background="secondary" spacing="compact" topDivider={false}>
        <SectionHeading
          eyebrow="Design Tokens"
          title="Color Palette"
          description="All colors are defined as CSS custom properties and Tailwind utilities."
          align="left"
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {colorSwatches.map(({ name, bg, label, dark }) => (
            <div key={name} className="flex flex-col gap-2">
              <div
                className={`h-16 rounded-lg border border-brand-border ${bg}`}
              />
              <div>
                <p className={`text-sm font-semibold ${dark ? 'text-brand-dark' : 'text-brand-text'}`} style={{ color: 'var(--color-text)' }}>
                  {name}
                </p>
                <p className="font-mono text-xs text-brand-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Typography ─────────────────────────────────────── */}
      <Section background="primary" spacing="compact" topDivider>
        <SectionHeading
          eyebrow="Typography"
          title="Type Scale"
          align="left"
        />

        <div className="mt-10 flex flex-col gap-6 border-l-2 border-brand-border pl-6">
          <div>
            <p className="mb-1 font-mono text-xs text-brand-muted">display-2xl · 72px · 700</p>
            <span className="text-[72px] font-bold leading-none tracking-tight text-brand-text">
              Aa
            </span>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-brand-muted">display-lg · 48px · 700</p>
            <span className="text-5xl font-bold leading-tight tracking-tight text-brand-text">
              Premium Agency
            </span>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-brand-muted">display-md · 36px · 700</p>
            <span className="text-4xl font-bold tracking-tight text-brand-text">
              Design. Code. Growth.
            </span>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-brand-muted">body-xl · 20px · 400</p>
            <span className="text-xl leading-relaxed text-brand-text">
              We build premium digital products for ambitious brands.
            </span>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-brand-muted">body · 16px · 400 · muted</p>
            <span className="text-base leading-relaxed text-brand-muted">
              From strategy to execution — websites, marketing, SEO, AI and branding.
            </span>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-brand-muted">gradient text utility</p>
            <span className="text-gradient text-4xl font-bold tracking-tight">
              Gradient Heading
            </span>
          </div>
        </div>
      </Section>

      {/* ── Buttons ────────────────────────────────────────── */}
      <Section background="secondary" spacing="compact" topDivider>
        <SectionHeading
          eyebrow="Components"
          title="Button Variants"
          align="left"
        />

        <div className="mt-10 flex flex-col gap-10">
          {/* Size rows */}
          {(['primary', 'secondary', 'outline'] as const).map((variant) => (
            <div key={variant} className="flex flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-widest text-brand-muted">
                {variant}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant={variant} size="sm">Small</Button>
                <Button variant={variant} size="md">Medium</Button>
                <Button variant={variant} size="lg">Large</Button>
                <Button variant={variant} size="md">
                  With icon <ArrowRight size={16} />
                </Button>
                <Button variant={variant} size="md" disabled>
                  Disabled
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Component Showcase ─────────────────────────────── */}
      <Section background="primary" spacing="compact" topDivider>
        <SectionHeading
          eyebrow="Components"
          title="Section & Heading Components"
          description="SectionHeading supports left, center and right alignment with optional eyebrow and description."
          align="center"
        />

        {/* Centered variant */}
        <div className="mt-12 rounded-2xl border border-brand-border bg-brand-surface p-8">
          <SectionHeading
            eyebrow="Centered Example"
            title="Build Something Great"
            description="This is how a centered section heading looks on a surface card. The eyebrow includes a small accent line."
            align="center"
          />
        </div>
      </Section>

      {/* ── Service Cards preview ──────────────────────────── */}
      <Section background="secondary" spacing="compact" topDivider>
        <SectionHeading
          eyebrow="Phase Preview"
          title="Card Component Pattern"
          description="Reusable card patterns that will be used in the services, portfolio and blog sections."
          align="left"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewCards.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="group rounded-2xl border border-brand-border bg-brand-bg p-6 transition-colors duration-200 hover:border-brand-accent/40"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent transition-colors duration-200 group-hover:bg-brand-accent/20">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-brand-text">{title}</h3>
              <p className="text-sm leading-relaxed text-brand-muted">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Utilities showcase ─────────────────────────────── */}
      <Section background="primary" spacing="compact" topDivider>
        <SectionHeading
          eyebrow="Utilities"
          title="Visual Utilities"
          align="left"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Glow effects */}
          <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-muted">
              Glow — accent
            </p>
            <div className="flex h-20 items-center justify-center rounded-xl bg-brand-accent/10 glow-accent">
              <span className="text-sm font-semibold text-brand-accent">.glow-accent</span>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-muted">
              Glow — blue
            </p>
            <div className="flex h-20 items-center justify-center rounded-xl bg-brand-blue/10 glow-blue">
              <span className="text-sm font-semibold text-brand-blue">.glow-blue</span>
            </div>
          </div>

          {/* Focus state demo */}
          <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-muted">
              Focus / Accessibility
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="sm">Tab to focus me</Button>
              <Button variant="outline" size="sm">Or me</Button>
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              Press <kbd className="rounded border border-brand-border px-1.5 py-0.5 font-mono text-xs">Tab</kbd> to see accessible focus ring.
            </p>
          </div>

          {/* Checklist pattern */}
          <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-muted">
              Feature list pattern
            </p>
            <ul className="flex flex-col gap-2">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-brand-text">
                  <Check size={15} className="shrink-0 text-brand-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* ── Status footer ──────────────────────────────────── */}
      <div className="divider" />
      <Container>
        <div className="flex flex-col items-center gap-2 py-10 text-center">
          <p className="text-sm text-brand-muted">
            Phase 02 complete — design system ready.
          </p>
          <p className="font-mono text-xs text-brand-border">
            Next: Phase 03 — Header &amp; Desktop Navigation
          </p>
        </div>
      </Container>

    </div>
  )
}

/* ── Static preview data ───────────────────────────────────── */

const colorSwatches = [
  { name: 'Background',  bg: 'bg-brand-bg',      label: '#080B15' },
  { name: 'Surface',     bg: 'bg-brand-surface',  label: '#111728' },
  { name: 'Accent',      bg: 'bg-brand-accent',   label: '#D8FA82', dark: true },
  { name: 'Blue',        bg: 'bg-brand-blue',     label: '#7296FF' },
  { name: 'Text',        bg: 'bg-brand-text',     label: '#F7F8FC', dark: true },
  { name: 'Muted',       bg: 'bg-brand-muted',    label: '#ADB8CF', dark: true },
  { name: 'Border',      bg: 'bg-brand-border',   label: '#263148' },
  { name: 'Light BG',   bg: 'bg-brand-light',    label: '#F1F3F8', dark: true },
  { name: 'Dark Text',  bg: 'bg-brand-dark',     label: '#101727' },
]

const previewCards = [
  {
    icon: Layers,
    title: 'Website Development',
    body: 'High-performance, responsive websites and web applications built for growth.',
  },
  {
    icon: Zap,
    title: 'AI & Automation',
    body: 'Intelligent workflows that eliminate repetitive work and unlock scale.',
  },
  {
    icon: Palette,
    title: 'Graphic Design & Branding',
    body: 'Distinctive visual identities that make a lasting first impression.',
  },
]

const features = [
  'Accessible focus states',
  'Reduced-motion support',
  'Responsive typography',
  'CSS custom property tokens',
  'Tailwind utility generation',
]
