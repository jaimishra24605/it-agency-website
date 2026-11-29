import type { CapabilityItem } from '@/types'

interface CapabilityStripProps {
  items: CapabilityItem[]
  className?: string
}

/**
 * CapabilityStrip — Four-pillar capability bar (Strategy, Design, Engineering, Growth).
 *
 * Displayed at the base of the Hero section on dark surface tokens.
 */
export default function CapabilityStrip({
  items,
  className = '',
}: CapabilityStripProps) {
  return (
    <div
      className={`border-t border-brand-border/80 pt-8 ${className}`.trim()}
      aria-label="Core capabilities"
    >
      <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="group flex flex-col gap-1.5 border-l border-brand-border/70 pl-4 transition-colors duration-200 hover:border-brand-accent/60"
          >
            <dt className="flex items-center gap-2 text-sm font-semibold tracking-tight text-brand-text transition-colors duration-200 group-hover:text-brand-accent sm:text-base">
              <span className="font-mono text-xs font-medium text-brand-blue">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{item.label}</span>
            </dt>
            <dd className="text-xs leading-relaxed text-brand-muted sm:text-sm">
              {item.description}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
