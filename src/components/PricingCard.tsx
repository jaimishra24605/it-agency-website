import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PricingPackage } from '@/types'

interface PricingCardProps {
  pkg: PricingPackage
}

/**
 * PricingCard — Quotation-based service tier card.
 *
 * Designed for dark surfaces (`#111728` / `#080B15`) with clear feature lists
 * and a direct CTA to the `/contact` quotation route.
 */
export default function PricingCard({ pkg }: PricingCardProps) {
  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${
        pkg.isPopular
          ? 'border-brand-accent/60 bg-brand-bg shadow-[0_18px_42px_color-mix(in_srgb,#D8FA82_10%,transparent)]'
          : 'border-brand-border bg-brand-bg/85 hover:border-brand-accent/45 hover:bg-brand-bg'
      }`}
    >
      <div>
        {/* ── Header & Quotation Label ──────────────────────── */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-brand-text">
            {pkg.name}
          </h3>
        </div>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-brand-accent">
            {pkg.price}
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-brand-muted">
            Scoped to requirements
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-brand-muted">
          {pkg.description}
        </p>

        {/* ── Features Checklist ────────────────────────────── */}
        <ul
          className="mt-6 space-y-3 border-t border-brand-border/80 pt-6"
          aria-label={`${pkg.name} included scope`}
        >
          {pkg.features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-2.5 text-sm leading-snug text-brand-text/90"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent">
                <Check size={13} strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── Quotation CTA ───────────────────────────────────── */}
      <div className="mt-8 pt-2">
        <Link
          to={pkg.ctaHref}
          className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg motion-reduce:transition-none ${
            pkg.isPopular
              ? 'bg-brand-accent text-brand-dark hover:brightness-105'
              : 'border border-brand-border bg-brand-surface text-brand-text hover:border-brand-accent/60 hover:text-brand-accent'
          }`}
        >
          {pkg.ctaLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
