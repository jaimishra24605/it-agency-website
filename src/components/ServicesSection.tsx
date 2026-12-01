import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import CmsStatus from '@/components/CmsStatus'
import type { CmsState } from '@/hooks/useCms'
import type { Service, ServicesSectionContent } from '@/types'

interface ServicesSectionProps {
  content: ServicesSectionContent
  state: CmsState<Service[]> & { retry: () => void }
}

/**
 * ServicesSection — Six-discipline services showcase on dark surface.
 *
 * Uses `Section` (which wraps content in `Container` at 1280px max-width)
 * and `SectionHeading`, with a 3/2/1 responsive grid and CTA link.
 */
export default function ServicesSection({
  content,
  state,
}: ServicesSectionProps) {
  const services = state.data ?? []
  return (
    <Section
      id="services"
      background="secondary"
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
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-brand-border bg-brand-bg/70 px-5 text-sm font-semibold text-brand-text transition-all duration-200 hover:border-brand-accent/60 hover:text-brand-accent lg:self-auto"
        >
          {content.ctaLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* ── Services Grid (3 desktop, 2 tablet, 1 mobile) ───── */}
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <CmsStatus state={state} label="services" empty={!services.length ? 'No services are currently listed.' : undefined}
          className={state.data === undefined ? 'col-span-full min-h-[48rem] md:min-h-[39rem] lg:min-h-[30rem]' : 'col-span-full'} />
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </Section>
  )
}
