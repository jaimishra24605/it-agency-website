import {
  ArrowRight,
  FileText,
  GitCommitHorizontal,
  KeyRound,
  LifeBuoy,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import type { TrustPillar, TrustSectionContent } from '@/types'

interface TrustSectionProps {
  content: TrustSectionContent
}

const trustIconMap = {
  FileText,
  GitCommitHorizontal,
  KeyRound,
  LifeBuoy,
} as const satisfies Record<TrustPillar['icon'], typeof FileText>

/**
 * TrustSection — Delivery transparency, ownership, and support standards on light surface (#F1F3F8).
 *
 * Builds confidence through clear working principles rather than fabricated logos or metrics.
 */
export default function TrustSection({ content }: TrustSectionProps) {
  return (
    <Section
      id="trust"
      background="light"
      spacing="default"
      aria-label={content.title}
    >
      {/* ── Header & CTA ────────────────────────────────────── */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="left"
          tone="light"
        />

        <Link
          to={content.ctaHref}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-brand-dark px-5 text-sm font-semibold text-brand-text transition-all duration-200 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light motion-reduce:transition-none lg:self-auto"
        >
          {content.ctaLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* ── Trust Pillars Grid (4 desktop, 2 tablet, 1 mobile) ─ */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {content.pillars.map((pillar) => {
          const Icon = trustIconMap[pillar.icon]

          return (
            <article
              key={pillar.id}
              className="group flex flex-col rounded-2xl border border-brand-dark/10 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-dark/25 hover:shadow-[0_14px_34px_color-mix(in_srgb,#101727_8%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-dark/10 bg-brand-light text-brand-dark transition-colors duration-200 group-hover:border-brand-dark group-hover:bg-brand-dark group-hover:text-brand-accent motion-reduce:transition-none">
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </span>

              <h3 className="mt-5 text-lg font-bold tracking-tight text-brand-dark!">
                {pillar.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-brand-dark/70">
                {pillar.description}
              </p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
