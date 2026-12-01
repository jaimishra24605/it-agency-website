import type { Ref } from 'react'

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
   * Surface tone the heading sits on.
   * 'dark'  — light text for dark backgrounds (default)
   * 'light' — dark text (#101727) for light backgrounds (#F1F3F8)
   */
  tone?: 'dark' | 'light'
  /**
   * Semantic heading level for the title.
   * @default 'h2'
   */
  as?: 'h1' | 'h2' | 'h3'
  headingRef?: Ref<HTMLHeadingElement>
  className?: string
}

const alignMap = {
  left:   'items-start text-left',
  center: 'items-center text-center',
  right:  'items-end text-right',
}

const toneMap = {
  dark: {
    eyebrow: 'text-brand-accent',
    eyebrowLine: 'bg-brand-accent',
    title: 'text-brand-text',
    description: 'text-brand-muted',
  },
  light: {
  eyebrow: 'text-brand-dark/80',
  eyebrowLine: 'bg-brand-dark/40',
  title: 'text-brand-dark!',
  description: 'text-brand-dark/70',
},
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
  tone = 'dark',
  as: Heading = 'h2',
  headingRef,
  className = '',
}: SectionHeadingProps) {
  const styles = toneMap[tone]

  return (
    <div
      className={`flex flex-col gap-4 ${alignMap[align]} ${className}`.trim()}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest ${styles.eyebrow}`}
          aria-hidden="false"
        >
          <span
            className={`h-px w-6 ${styles.eyebrowLine}`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}

      <Heading
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className={`text-display-md font-bold tracking-tight md:text-display-lg ${styles.title}`}
      >
        {title}
      </Heading>

      {description && (
        <p className={`max-w-2xl text-body-lg leading-relaxed ${styles.description}`}>
          {description}
        </p>
      )}
    </div>
  )
}
