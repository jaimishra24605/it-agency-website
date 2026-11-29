import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CapabilityStrip from '@/components/CapabilityStrip'
import Container from '@/components/Container'
import OrbitalGraphic from '@/components/OrbitalGraphic'
import type { HeroContent } from '@/types'

interface HeroSectionProps {
  content: HeroContent
}

/**
 * HeroSection — Production homepage hero with two-column desktop layout,
 * dedicated mobile stacking, animated orbital mesh, and capability strip.
 */
export default function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-brand-bg pt-12 pb-14 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-24"
    >
      {/* ── Ambient Background Lighting ───────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-brand-blue/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-brand-accent/5 blur-[130px]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ── Left Column: Editorial Copy & CTAs ────────────── */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            {/* Eyebrow */}
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-pill border border-brand-border bg-brand-surface/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-brand-muted sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-accent animate-pulse-soft" />
              <span>{content.eyebrow}</span>
            </div>

            {/* Primary Heading */}
            <h1
              id="hero-heading"
              style={{ animationDelay: '70ms' }}
              className="animate-fade-up mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-brand-text sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            >
              {content.heading}
            </h1>

            {/* Blue Subheading */}
            <p
              style={{ animationDelay: '130ms' }}
              className="animate-fade-up mt-3 text-2xl font-bold tracking-tight text-brand-blue sm:text-3xl lg:text-[2.25rem]"
            >
              {content.subheading}
            </p>

            {/* Description */}
            <p
              style={{ animationDelay: '190ms' }}
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg"
            >
              {content.description}
            </p>

            {/* CTA Row */}
            <div
              style={{ animationDelay: '250ms' }}
              className="animate-fade-up mt-8 flex w-full flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center lg:justify-start"
            >
              <Link
                to={content.primaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-brand-accent px-7 text-base font-semibold text-brand-dark shadow-[0_0_24px_color-mix(in_srgb,#D8FA82_28%,transparent)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_32px_color-mix(in_srgb,#D8FA82_45%,transparent)] active:brightness-95"
              >
                {content.primaryCta.label}
                <ArrowRight size={18} />
              </Link>

              <Link
                to={content.secondaryCta.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-surface/50 px-7 text-base font-semibold text-brand-text transition-colors duration-200 hover:border-brand-accent/50 hover:text-brand-accent"
              >
                {content.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* ── Right Column: Animated Orbital Mesh ───────────── */}
          <div
            style={{ animationDelay: '160ms' }}
            className="animate-fade-in lg:col-span-5"
          >
            <OrbitalGraphic />
          </div>
        </div>

        {/* ── Capability Strip ────────────────────────────────── */}
        <div
          style={{ animationDelay: '300ms' }}
          className="animate-fade-up mt-14 lg:mt-20"
        >
          <CapabilityStrip items={content.capabilities} />
        </div>
      </Container>
    </section>
  )
}
