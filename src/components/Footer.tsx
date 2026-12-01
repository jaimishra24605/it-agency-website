import { Link } from 'react-router-dom'
import Container from '@/components/Container'
import { brand } from '@/lib/brand'
import type { FooterContent } from '@/types'

interface FooterProps {
  content: FooterContent
  aboutDescription: string
}

/**
 * Footer — Four-column site footer on primary dark background (#080B15).
 *
 * Uses centralized brand values from `src/lib/brand.ts`, muted links,
 * and a bottom copyright divider within the 1280px container.
 */
export default function Footer({ content, aboutDescription }: FooterProps) {
  return (
    <footer className="border-t border-brand-border bg-brand-bg text-brand-text">
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* ── Brand Column ──────────────────────────────────── */}
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-brand-text transition-colors duration-200 hover:text-brand-accent motion-reduce:transition-none"
            >
              <span>{brand.name}</span>
            </Link>

            <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
              {brand.tagline}
            </p>

            <p className="max-w-xs text-sm leading-relaxed text-brand-muted">
              {aboutDescription}
            </p>
          </div>

          {/* ── Navigation Columns ────────────────────────────── */}
          {content.columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-brand-text">
                {column.title}
              </h2>

              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={
                          link.href.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className="text-sm text-brand-muted transition-colors duration-200 hover:text-brand-accent motion-reduce:transition-none"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-sm text-brand-muted transition-colors duration-200 hover:text-brand-accent motion-reduce:transition-none"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom Copyright Divider ────────────────────────── */}
        <div className="mt-12 flex flex-col gap-3 border-t border-brand-border pt-6 text-xs text-brand-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{content.legalNote}</p>
          <p>{brand.tagline}</p>
        </div>
      </Container>
    </footer>
  )
}
