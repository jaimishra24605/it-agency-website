import { ArrowRight, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceIconMap } from '@/lib/serviceIcons'
import { serviceHref } from '@/lib/cmsModel'
import type { Service } from '@/types'

interface ServiceCardProps {
  service: Service
  index: number
}

/**
 * ServiceCard — Premium service discipline card linking to `/services/:slug`.
 *
 * Uses dark surface tokens, subtle borders, blue accents, and lime hover states.
 */
export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = Object.hasOwn(serviceIconMap, service.icon) ? serviceIconMap[service.icon] : Layers
  const serviceNumber = String(index + 1).padStart(2, '0')

  return (
    <Link
      to={serviceHref(service.slug)}
      className="group relative flex h-full flex-col justify-between rounded-2xl border border-brand-border bg-brand-bg/85 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-accent/50 hover:bg-brand-bg hover:shadow-[0_18px_42px_color-mix(in_srgb,#D8FA82_8%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-surface sm:p-7"
    >
      <div>
        {/* ── Top Row: Icon + Index ─────────────────────────── */}
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-border bg-brand-surface text-brand-blue transition-colors duration-200 group-hover:border-brand-accent/40 group-hover:bg-brand-accent/10 group-hover:text-brand-accent">
            <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
          </span>

          <span className="font-mono text-xs font-semibold tracking-widest text-brand-blue/80 transition-colors duration-200 group-hover:text-brand-accent">
            {serviceNumber}
          </span>
        </div>

        {/* ── Title & Excerpt ───────────────────────────────── */}
        <h3 className="mt-6 text-xl font-bold tracking-tight text-brand-text transition-colors duration-200 group-hover:text-brand-accent">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-brand-muted">
          {service.excerpt}
        </p>
      </div>

      {/* ── Footer Link Cue ─────────────────────────────────── */}
      <div className="mt-6 flex items-center justify-between border-t border-brand-border/70 pt-4 text-sm font-semibold text-brand-muted transition-colors duration-200 group-hover:text-brand-accent">
        <span>Explore discipline</span>
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </div>
    </Link>
  )
}
