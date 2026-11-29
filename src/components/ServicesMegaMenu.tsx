import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  Palette,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '@/data/services'

interface ServicesMegaMenuProps {
  isOpen: boolean
  onClose: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

const serviceIconMap: Record<string, LucideIcon> = {
  Globe,
  TrendingUp,
  Search,
  Cpu,
  Palette,
  Code2,
}

/**
 * ServicesMegaMenu — Desktop dropdown panel for the Services navigation item.
 *
 * Renders the 6 core agency services from `src/data/services.ts` alongside
 * a featured consultation & overview panel.
 */
export default function ServicesMegaMenu({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ServicesMegaMenuProps) {
  if (!isOpen) return null

  return (
    <div
      id="services-mega-menu"
      role="region"
      aria-label="Services menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute inset-x-0 top-full z-50 pt-3 animate-fade-in"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-brand-border bg-brand-surface/95 shadow-[0_24px_64px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <div className="grid grid-cols-12">
            {/* ── Left: 6 Services Grid ─────────────────────────── */}
            <div className="col-span-8 p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
                  Our Capabilities
                </p>
                <Link
                  to="/services"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-accent transition-colors hover:text-brand-text"
                >
                  View all services
                  <ArrowRight size={13} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {services.map((service) => {
                  const Icon = serviceIconMap[service.icon] ?? Layers

                  return (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      onClick={onClose}
                      className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-all duration-150 hover:border-brand-border hover:bg-brand-bg/70"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-border bg-brand-bg text-brand-accent transition-colors duration-150 group-hover:border-brand-accent/40 group-hover:bg-brand-accent/10">
                        <Icon size={18} strokeWidth={1.75} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-brand-text transition-colors group-hover:text-brand-accent">
                            {service.title}
                          </span>
                          <ArrowRight
                            size={14}
                            className="shrink-0 text-brand-muted opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-brand-accent group-hover:opacity-100"
                          />
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-brand-muted">
                          {service.excerpt}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* ── Right: Featured Strategy Panel ────────────────── */}
            <div className="col-span-4 flex flex-col justify-between border-l border-brand-border bg-brand-bg/65 p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand-border bg-brand-surface px-3 py-1 text-xs font-medium text-brand-accent">
                  <Sparkles size={12} />
                  Custom Solutions
                </span>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-brand-text">
                  Not sure where to start?
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Tell us about your goals and we will recommend the right mix of
                  design, engineering, SEO, and AI automation.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-accent px-4 text-sm font-semibold text-brand-dark shadow-[0_0_20px_color-mix(in_srgb,#D8FA82_20%,transparent)] transition-all duration-150 hover:brightness-105"
                >
                  Book a Free Consultation
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/pricing"
                  onClick={onClose}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-brand-border bg-brand-surface/60 px-4 text-sm font-medium text-brand-text transition-colors duration-150 hover:border-brand-accent/40 hover:text-brand-accent"
                >
                  Explore Pricing Packages
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
