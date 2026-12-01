import {
  ArrowRight,
  ChevronDown,
  Layers,
  X,
} from 'lucide-react'
import type { RefObject } from 'react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useServices, useSite } from '@/hooks/useCms'
import { serviceIconMap } from '@/lib/serviceIcons'
import { serviceHref } from '@/lib/cmsModel'
import CmsStatus from '@/components/CmsStatus'
import { brand } from '@/lib/brand'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
}

/**
 * MobileMenu — Responsive slide-over navigation drawer for viewports below `lg`.
 *
 * Includes an expandable Services accordion, primary links, lime CTA,
 * body scroll locking, Escape key handling, and focus management.
 */
export default function MobileMenu({
  isOpen,
  onClose,
  triggerRef,
}: MobileMenuProps) {
  const { nav: primaryNavItems, header: headerCta } = useSite()
  const services = useServices()
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  // Focus close button on open and handle Escape + Tab focus trap
  useEffect(() => {
    if (!isOpen) return

    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        triggerRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, triggerRef])

  if (!isOpen) return null

  const handleClose = () => {
    onClose()
    triggerRef.current?.focus()
  }

  return (
    <div
      id="mobile-navigation-panel"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex justify-end overflow-x-hidden lg:hidden"
    >
      {/* ── Backdrop ──────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="fixed inset-0 bg-brand-bg/80 backdrop-blur-md animate-fade-in"
      />

      {/* ── Drawer Panel ──────────────────────────────────────── */}
      <div
        ref={panelRef}
        className="relative z-10 flex h-dvh w-full max-w-sm flex-col overflow-y-auto overflow-x-hidden border-l border-brand-border bg-brand-bg shadow-[-24px_0_64px_rgba(0,0,0,0.65)]"
      >
        {/* Drawer Header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-brand-border px-5">
          <Link
            to="/"
            onClick={onClose}
            className="inline-flex items-center gap-2.5"
            aria-label={`${brand.name} home`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border bg-brand-surface">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-brand-accent"
              >
                <path
                  d="M4 5.5C4 4.67157 4.67157 4 5.5 4H12.5C16.6421 4 20 7.35786 20 11.5C20 15.6421 16.6421 19 12.5 19H5.5C4.67157 19 4 18.3284 4 17.5V5.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="12" cy="11.5" r="2.75" fill="#7296FF" />
              </svg>
            </span>
            <span className="text-base font-bold tracking-tight text-brand-text">
              {brand.name}
            </span>
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-border bg-brand-surface text-brand-muted transition-colors duration-150 hover:border-brand-accent/40 hover:text-brand-text"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Mobile primary navigation"
          className="flex flex-1 flex-col gap-1.5 px-4 py-5"
        >
          {primaryNavItems.map((item) => {
            if (item.hasMegaMenu) {
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-transparent bg-brand-surface/40"
                >
                  <button
                    type="button"
                    aria-expanded={isServicesOpen}
                    aria-controls="mobile-services-accordion"
                    onClick={() => setIsServicesOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium text-brand-text transition-colors duration-150 hover:bg-brand-surface"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={18}
                      className={[
                        'text-brand-muted transition-transform duration-200',
                        isServicesOpen ? 'rotate-180 text-brand-accent' : '',
                      ].join(' ')}
                    />
                  </button>

                  {isServicesOpen && (
                    <div
                      id="mobile-services-accordion"
                      className="flex flex-col gap-1 border-t border-brand-border/70 px-2 py-2.5"
                    >
                      <CmsStatus state={services} label="services" empty={!services.data?.length ? 'No services are currently listed.' : undefined} className="py-2" />
                      {services.data?.map((service) => {
                        const Icon = Object.hasOwn(serviceIconMap, service.icon) ? serviceIconMap[service.icon] : Layers
                        return (
                          <Link
                            key={service.id}
                            to={serviceHref(service.slug)}
                            onClick={onClose}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-brand-muted transition-colors duration-150 hover:bg-brand-surface hover:text-brand-accent"
                          >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-brand-border bg-brand-bg text-brand-accent">
                              <Icon size={15} />
                            </span>
                            <span className="truncate">{service.title}</span>
                          </Link>
                        )
                      })}

                      <Link
                        to="/services"
                        onClick={onClose}
                        className="mt-1 flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-accent transition-colors hover:bg-brand-surface"
                      >
                        <span>View all services</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={({ isActive }) =>
                  [
                    'rounded-xl px-4 py-3 text-base font-medium transition-colors duration-150',
                    isActive
                      ? 'bg-brand-surface text-brand-accent'
                      : 'text-brand-text hover:bg-brand-surface/70',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        {/* Drawer Footer CTA */}
        <div className="shrink-0 border-t border-brand-border p-4">
          <Link
            to={headerCta.href}
            onClick={onClose}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-accent px-5 text-sm font-semibold text-brand-dark shadow-[0_0_20px_color-mix(in_srgb,#D8FA82_25%,transparent)] transition-all duration-200 hover:brightness-105 active:brightness-95"
          >
            {headerCta.label}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
