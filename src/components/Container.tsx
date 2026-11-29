import type { ElementType, HTMLAttributes, ReactNode } from 'react'

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  children: ReactNode
  /**
   * 'default'  — px-4 sm:px-6 lg:px-8, max-w-[1280px]
   * 'narrow'   — additional max-w cap at 768px (for prose/forms)
   * 'wide'     — full width up to 1536px
   */
  size?: 'default' | 'narrow' | 'wide'
}

const sizeMap = {
  default: 'mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8',
  narrow:  'mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8',
  wide:    'mx-auto w-full max-w-[1536px] px-4 sm:px-6 lg:px-8',
}

/**
 * Container — constrains content to max-width and adds horizontal padding.
 *
 * @example
 * <Container>…</Container>
 * <Container as="article" size="narrow">…</Container>
 */
export default function Container({
  as: Tag = 'div',
  size = 'default',
  children,
  className = '',
  ...rest
}: ContainerProps) {
  return (
    <Tag className={`${sizeMap[size]} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
