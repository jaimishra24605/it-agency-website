import PricingCard from '@/components/PricingCard'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import CmsStatus from '@/components/CmsStatus'
import type { CmsState } from '@/hooks/useCms'
import type { PricingPackage, PricingSectionContent } from '@/types'

interface PricingSectionProps {
  content: PricingSectionContent
  state: CmsState<PricingPackage[]> & { retry: () => void }
}

/**
 * PricingSection — Custom quotation-based pricing categories on secondary dark surface (#111728).
 *
 * Displays Website Solutions, Business & E-commerce Solutions, and Custom Software & Digital Solutions.
 */
export default function PricingSection({
  content,
  state,
}: PricingSectionProps) {
  const packages = state.data ?? []
  return (
    <Section
      id="pricing"
      background="secondary"
      spacing="default"
      topDivider
      aria-label={content.title}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="left"
        />
      </div>

      {/* ── Three Pricing Category Cards ────────────────────── */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <CmsStatus state={state} label="pricing packages" empty={!packages.length ? 'No pricing packages are currently listed.' : undefined}
          className={state.data === undefined ? 'col-span-full min-h-80' : 'col-span-full'} />
        {packages.map((pkg) => (
          <PricingCard key={pkg.id} pkg={pkg} />
        ))}
      </div>

      {/* ── Scope Transparency Note ─────────────────────────── */}
      <p className="mt-8 text-center text-sm text-brand-muted">
        {content.note}
      </p>
    </Section>
  )
}
