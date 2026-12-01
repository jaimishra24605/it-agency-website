import { ArrowRight, ChevronDown } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from '@/components/Container'
import MobileMenu from '@/components/MobileMenu'
import ServicesMegaMenu from '@/components/ServicesMegaMenu'
import { useSite } from '@/hooks/useCms'
import { brand } from '@/lib/brand'

const CLOSE_DELAY_MS = 140

/**
 * Header — Sticky desktop navigation bar with Services mega menu.
 *
 * Mobile drawer navigation will be added in Phase 04.
 */
export default function Header() {
  const { nav: primaryNavItems, header: headerCta } = useSite()
  const { pathname } = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [openPath, setOpenPath] = useState<string | null>(null)
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null)
  const isMegaMenuOpen = openPath === pathname
  const isMobileMenuOpen = mobileOpenPath === pathname

  const headerRef = useRef<HTMLElement>(null)
  const servicesTriggerRef = useRef<HTMLButtonElement>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement>(null)
  const closeTimerRef = useRef<number | null>(null)

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const openMegaMenu = useCallback(() => {
    clearCloseTimer()
    setOpenPath(pathname)
  }, [clearCloseTimer, pathname])

  const scheduleCloseMegaMenu = useCallback(() => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setOpenPath(null)
    }, CLOSE_DELAY_MS)
  }, [clearCloseTimer])

  const closeMegaMenu = useCallback(() => {
    clearCloseTimer()
    setOpenPath(null)
  }, [clearCloseTimer])

  const toggleMobileMenu = useCallback(() => {
    setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
  }, [pathname])

  const closeMobileMenu = useCallback(() => {
    setMobileOpenPath(null)
  }, [])

  // Close mobile drawer if viewport expands to desktop
  useEffect(() => {
    if (!isMobileMenuOpen) return
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpenPath(null)
      }
    }
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [isMobileMenuOpen])

  // Track scroll state for subtle backdrop elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close on Escape key or outside click
  useEffect(() => {
    if (!isMegaMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMegaMenu()
        servicesTriggerRef.current?.focus()
      }
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMegaMenu()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [isMegaMenuOpen, closeMegaMenu])

  // Cleanup pending timer on unmount
  useEffect(() => clearCloseTimer, [clearCloseTimer])

  const isServicesActive = pathname.startsWith('/services')

  return (
    <header
      ref={headerRef}
      className={[
        'sticky top-0 z-50 w-full transition-all duration-200',
        isScrolled || isMegaMenuOpen
          ? 'border-b border-brand-border bg-brand-bg/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl'
          : 'border-b border-transparent bg-brand-bg/80 backdrop-blur-md',
      ].join(' ')}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-8 lg:h-20">
          {/* ── Brand Logo ────────────────────────────────────── */}
          <Link
            to="/"
            className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
            aria-label={`${brand.name} home`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-border bg-brand-surface transition-colors duration-200 group-hover:border-brand-accent/50">
              <svg
                width="20"
                height="20"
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
            <span className="text-lg font-bold tracking-tight text-brand-text">
              {brand.name}
            </span>
          </Link>

          {/* ── Desktop Navigation ────────────────────────────── */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {primaryNavItems.map((item) => {
              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.label}
                    onMouseEnter={openMegaMenu}
                    onMouseLeave={scheduleCloseMegaMenu}
                    className="relative"
                  >
                    <button
                      ref={servicesTriggerRef}
                      type="button"
                      aria-expanded={isMegaMenuOpen}
                      aria-haspopup="true"
                      aria-controls="services-mega-menu"
                      onClick={() =>
                        isMegaMenuOpen ? closeMegaMenu() : openMegaMenu()
                      }
                      className={[
                        'inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150',
                        isMegaMenuOpen || isServicesActive
                          ? 'bg-brand-surface text-brand-accent'
                          : 'text-brand-muted hover:bg-brand-surface/60 hover:text-brand-text',
                      ].join(' ')}
                    >
                      {item.label}
                      <ChevronDown
                        size={15}
                        className={[
                          'transition-transform duration-200',
                          isMegaMenuOpen ? 'rotate-180 text-brand-accent' : '',
                        ].join(' ')}
                      />
                    </button>
                  </div>
                )
              }

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    [
                      'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150',
                      isActive
                        ? 'bg-brand-surface text-brand-accent'
                        : 'text-brand-muted hover:bg-brand-surface/60 hover:text-brand-text',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          {/* ── Desktop CTA ───────────────────────────────────── */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to={headerCta.href}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-accent px-5 text-sm font-semibold text-brand-dark shadow-[0_0_20px_color-mix(in_srgb,#D8FA82_25%,transparent)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_28px_color-mix(in_srgb,#D8FA82_40%,transparent)] active:brightness-95"
            >
              {headerCta.label}
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* ── Mobile Navigation Trigger ────────────────────── */}
          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={
              isMobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-border bg-brand-surface/70 text-brand-text transition-colors duration-150 hover:border-brand-accent/40 lg:hidden"
          >
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={[
                  'block h-0.5 w-full rounded-full bg-current transition-all duration-200 origin-center',
                  isMobileMenuOpen ? '	translate-y-1.75 rotate-45' : '',
                ].join(' ')}
              />
              <span
                className={[
                  'block h-0.5 w-full rounded-full bg-current transition-opacity duration-150',
                  isMobileMenuOpen ? 'opacity-0' : 'opacity-100',
                ].join(' ')}
              />
              <span
                className={[
                  'block h-0.5 w-full rounded-full bg-current transition-all duration-200 origin-center',
                  isMobileMenuOpen ? '-translate-y-1.75 -rotate-45' : '',
                ].join(' ')}
              />
            </span>
          </button>
        </div>
      </Container>

      {/* ── Services Mega Menu ────────────────────────────────── */}
      <ServicesMegaMenu
        isOpen={isMegaMenuOpen}
        onClose={closeMegaMenu}
        onMouseEnter={openMegaMenu}
        onMouseLeave={scheduleCloseMegaMenu}
      />

      {/* ── Mobile Navigation Drawer ──────────────────────────── */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        triggerRef={mobileTriggerRef}
      />
    </header>
  )
}
