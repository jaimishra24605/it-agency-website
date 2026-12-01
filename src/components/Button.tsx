import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

import { Link } from 'react-router-dom'
import type { LinkProps } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  className?: string
  fullWidth?: boolean
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined }

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined }

type ButtonAsLink = BaseProps & LinkProps & { href?: undefined }

type ButtonProps = ButtonAsButton | ButtonAsAnchor | ButtonAsLink

/** Shared style maps */
const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-brand-accent text-brand-dark font-semibold',
    'hover:brightness-105 active:brightness-95',
    'shadow-[0_0_20px_color-mix(in_srgb,#D8FA82_25%,transparent)]',
    'hover:shadow-[0_0_28px_color-mix(in_srgb,#D8FA82_40%,transparent)]',
  ].join(' '),

  secondary: [
    'bg-brand-surface text-brand-text font-semibold',
    'border border-brand-border',
    'hover:border-brand-accent/40 hover:bg-brand-surface/80',
  ].join(' '),

  outline: [
    'bg-transparent text-brand-text font-semibold',
    'border border-brand-border',
    'hover:border-brand-accent hover:text-brand-accent',
  ].join(' '),
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-sm rounded-md gap-1.5',
  md: 'h-11 px-6 text-sm rounded-lg gap-2',
  lg: 'h-13 px-8 text-base rounded-xl gap-2.5',
}

function buildClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  extra?: string,
) {
  return [
    // Base
    'inline-flex items-center justify-center',
    'transition-all duration-200 ease-out',
    'whitespace-nowrap select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg',
    'disabled:opacity-50 disabled:pointer-events-none',
    // Variant + size
    variantStyles[variant],
    sizeStyles[size],
    // Width
    fullWidth ? 'w-full' : '',
    // Extra
    extra ?? '',
  ]
    .filter(Boolean)
    .join(' ')
}

/**
 * Button — primary design system button.
 *
 * Renders a <button> by default, or an <a> when `href` is provided.
 * Variants: primary | secondary | outline
 * Sizes:    sm | md | lg
 *
 * @example
 * <Button variant="primary" size="lg">Get Started</Button>
 * <Button variant="outline" href="/contact">Contact Us</Button>
 */
export default function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className,
    children,
    ...rest
  } = props

  const cn = buildClassName(variant, size, fullWidth, className)

  if ('to' in rest && rest.to !== undefined) {
    const { to, ...linkRest } = rest
    return (
      <Link to={to} className={cn} {...linkRest}>
        {children}
      </Link>
    )
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as ButtonAsAnchor & { href: string }
    return (
      <a href={href} className={cn} {...anchorRest}>
        {children}
      </a>
    )
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button className={cn} {...buttonRest}>
      {children}
    </button>
  )
}
