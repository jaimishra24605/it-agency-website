import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import Container from './Container'

type SectionBackground = 'primary' | 'secondary' | 'light' | 'transparent'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  children: ReactNode
  /**
   * Which background variant to use.
   * 'primary'     — #080B15 (default dark background)
   * 'secondary'   — #111728 (elevated surface)
   * 'light'       — #F1F3F8 (light section, e.g. testimonials)
   * 'transparent' — no background, inherits parent
   */
  background?: SectionBackground
  /**
   * Vertical padding preset.
   * 'default' — py-16 md:py-24 lg:py-32
   * 'compact' — py-10 md:py-16
   * 'none'    — no vertical padding
   */
  spacing?: 'default' | 'compact' | 'none'
  /** Whether to constrain content inside a Container */
  contained?: boolean
  /** Container size (passed through to Container) */
  containerSize?: 'default' | 'narrow' | 'wide'
  /** Renders a 1px gradient divider at the top of the section */
  topDivider?: boolean
}

const bgMap: Record<SectionBackground, string> = {
  primary:     'bg-brand-bg',
  secondary:   'bg-brand-surface',
  light:       'bg-brand-light',
  transparent: '',
}

const spacingMap = {
  default: 'py-16 md:py-24 lg:py-32',
  compact: 'py-10 md:py-16',
  none:    '',
}

/**
 * Section — full-width page section with optional container.
 *
 * @example
 * <Section background="secondary" topDivider>
 *   <SectionHeading title="Services" />
 *   …
 * </Section>
 */
export default function Section({
  as: Tag = 'section',
  background = 'primary',
  spacing = 'default',
  contained = true,
  containerSize = 'default',
  topDivider = false,
  children,
  className = '',
  ...rest
}: SectionProps) {
  const sectionCn = [
    bgMap[background],
    spacingMap[spacing],
    'relative',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={sectionCn} {...rest}>
      {topDivider && <div className="divider absolute inset-x-0 top-0" />}
      {contained ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </Tag>
  )
}
