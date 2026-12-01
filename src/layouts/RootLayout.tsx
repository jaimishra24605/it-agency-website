import type { ReactNode } from 'react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { footerContent } from '@/data/footer'

interface RootLayoutProps {
  children: ReactNode
}

/**
 * RootLayout — wraps every page with global Header and Footer.
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer content={footerContent} />
    </div>
  )
}
