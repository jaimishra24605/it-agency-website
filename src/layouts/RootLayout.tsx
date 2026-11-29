import type { ReactNode } from 'react'

interface RootLayoutProps {
  children: ReactNode
}

/**
 * RootLayout — wraps every page.
 *
 * Header and Footer will be added in Phase 03 / Phase 10.
 * For now it simply renders the page content inside a flex column.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col">
      {/* Header placeholder — Phase 03 */}
      <main className="flex-1">{children}</main>
      {/* Footer placeholder — Phase 10 */}
    </div>
  )
}
