import { ArrowRight, Code2, Layers, Rocket, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import type { ProcessSectionContent, ProcessStep } from '@/types'

interface ProcessSectionProps {
  content: ProcessSectionContent
}

const stepIconMap = {
  Search,
  Layers,
  Code2,
  Rocket,
} as const satisfies Record<ProcessStep['icon'], typeof Search>

/**
 * ProcessSection — Four-step delivery workflow on primary dark background (#080B15).
 *
 * Displays numbered steps (Discovery, Strategy & Design, Development, Launch & Support)
 * with Lucide icons, subtle connecting lines, and a contact CTA.
 */
export default function ProcessSection({ content }: ProcessSectionProps) {
  return (
    <Section
      id="process"
      background="primary"
      spacing="default"
      topDivider
      aria-label={content.title}
    >
      {/* ── Section Header & CTA ────────────────────────────── */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="left"
        />

        <Link
          to={content.ctaHref}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-brand-border bg-brand-surface/80 px-5 text-sm font-semibold text-brand-text transition-all duration-200 hover:border-brand-accent/60 hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg motion-reduce:transition-none lg:self-auto"
        >
          {content.ctaLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* ── Four-Step Process Timeline ──────────────────────── */}
      <div className="relative mt-12">
        {/* Desktop horizontal connecting line */}
        <div
          className="pointer-events-none absolute top-11 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-brand-border via-brand-blue/50 to-brand-accent/50 lg:block"
          aria-hidden="true"
        />

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {content.steps.map((item) => {
            const Icon = stepIconMap[item.icon]

            return (
              <li
                key={item.id}
                className="group relative flex flex-col rounded-2xl border border-brand-border bg-brand-surface/80 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-accent/50 hover:bg-brand-surface hover:shadow-[0_18px_40px_color-mix(in_srgb,#7296FF_10%,transparent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* Step Node: Icon + Number */}
                <div className="flex items-center justify-between gap-4">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-border bg-brand-bg text-brand-blue transition-colors duration-200 group-hover:border-brand-accent/50 group-hover:text-brand-accent motion-reduce:transition-none">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <span className="font-mono text-xs font-semibold tracking-widest text-brand-accent/90">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-brand-text transition-colors duration-200 group-hover:text-brand-accent motion-reduce:transition-none">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
