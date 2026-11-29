interface SectionHeadingProps {
  /** Small label above the main title (e.g. "Our Services") */
  eyebrow?: string
  /** Main heading — supports a gradient highlight via <span class="text-gradient"> */
  title: string
  /** Optional subtitle / description */
  description?: string
  /** Horizontal alignment */
  align?: 'left' | 'center' | 'right'
  /**
   * Semantic heading level for the title.
   * @default 'h2'
   */
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

const alignMap = {
  left:   'items-start text-left',
  center: 'items-center text-center',
  right:  'items-end text-right',
}

/**
 * SectionHeading — consistent section heading with optional eyebrow and description.
 *
 * @example
 * <SectionHeading
 *   eyebrow="What We Do"
 *   title="Services That Drive Growth"
 *   description="End-to-end digital solutions…"
 *   align="center"
 * />
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-4 ${alignMap[align]} ${className}`.trim()}
    >
      {eyebrow && (
        <span
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-accent"
          aria-hidden="false"
        >
          <span
            className="h-px w-6 bg-brand-accent"
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}

      <Heading className="text-display-md font-bold tracking-tight text-brand-text md:text-display-lg">
        {title}
      </Heading>

      {description && (
        <p className="max-w-2xl text-body-lg leading-relaxed text-brand-muted">
          {description}
        </p>
      )}
    </div>
  )
}
