import type { ReactNode } from 'react'
import Header from '@/components/Header'

interface RootLayoutProps {
  children: ReactNode
}

/**
 * RootLayout — wraps every page.
 *
 * Footer will be added in Phase 10.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      {/* Footer placeholder — Phase 10 */}
    </div>
  )
}
