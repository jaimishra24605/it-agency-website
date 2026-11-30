import { ArrowRight, Code2, Compass, MessageSquare, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import type { AboutPillar, AboutSectionContent } from '@/types'

interface AboutSectionProps {
  content: AboutSectionContent
}

const pillarIconMap = {
  Compass,
  Code2,
  ShieldCheck,
  MessageSquare,
} as const satisfies Record<AboutPillar['icon'], typeof Compass>

/**
 * AboutSection — Introduces Digivora on a crisp light surface (#F1F3F8).
 *
 * Highlights Design. Code. Growth., requirement-led delivery, engineering quality,
 * transparency, and reliable communication without fabricated metrics.
 */
export default function AboutSection({ content }: AboutSectionProps) {
  return (
    <Section
      id="about"
      background="light"
      spacing="default"
      aria-label={content.title}
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* ── Left Column: Narrative & CTA ────────────────────── */}
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            align="left"
            tone="light"
          />

          <p className="mt-6 text-body-lg font-medium leading-relaxed text-brand-dark">
            {content.lead}
          </p>

          <p className="mt-4 text-base leading-relaxed text-brand-dark/75">
            {content.description}
          </p>

          <div className="mt-8">
            <Link
              to={content.ctaHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-dark px-6 text-sm font-semibold text-brand-text shadow-sm transition-all duration-200 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light motion-reduce:transition-none"
            >
              {content.ctaLabel}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* ── Right Column: Core Principles Grid ──────────────── */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {content.pillars.map((pillar) => {
            const Icon = pillarIconMap[pillar.icon]

            return (
              <article
                key={pillar.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-brand-dark/10 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-dark/25 hover:shadow-[0_14px_34px_color-mix(in_srgb,#101727_8%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-dark/10 bg-brand-light text-brand-dark transition-colors duration-200 group-hover:border-brand-dark group-hover:bg-brand-dark group-hover:text-brand-accent motion-reduce:transition-none">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-brand-dark">
                    {pillar.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-brand-dark/70">
                    {pillar.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
