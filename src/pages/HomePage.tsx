import { brand } from '@/lib/brand'

/**
 * Temporary Homepage — Phase 01 scaffold
 *
 * This is a minimal placeholder to verify routing and
 * the design system baseline work correctly.
 *
 * The full homepage design will be implemented in Phases 05–10.
 */
export default function HomePage() {
  return (
    <section
      className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center"
      style={{ background: 'var(--color-bg-primary)' }}
    >
      {/* Logo wordmark */}
      <div className="flex items-center gap-2">
        <span
          className="text-4xl font-bold tracking-tight"
          style={{ color: 'var(--color-text)' }}
        >
          {brand.name}
        </span>
        <span
          className="rounded px-2 py-0.5 text-sm font-semibold uppercase tracking-widest"
          style={{
            background: 'var(--color-accent)',
            color: 'var(--color-dark-text)',
          }}
        >
          Phase 01
        </span>
      </div>

      {/* Tagline */}
      <p
        className="text-lg font-medium"
        style={{ color: 'var(--color-accent)' }}
      >
        {brand.tagline}
      </p>

      {/* Description */}
      <p
        className="max-w-md text-base leading-relaxed"
        style={{ color: 'var(--color-muted)' }}
      >
        {brand.description}
      </p>

      {/* Status badge */}
      <div
        className="rounded-full border px-4 py-1.5 text-sm"
        style={{
          borderColor: 'var(--color-border)',
          color: 'var(--color-muted)',
        }}
      >
        Project initialised — awaiting Phase 02
      </div>
    </section>
  )
}
