import { useMemo } from 'react'
import type { ReactNode } from 'react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { getFooterContent } from '@/data/footer'
import { useServices, useSite } from '@/hooks/useCms'

export default function RootLayout({ children }: { children: ReactNode }) {
  const services = useServices()
  const site = useSite()
  const footer = useMemo(() => getFooterContent(services.data ?? [], site.nav, site.contactEmail, site.header), [services.data, site])

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer content={footer}
        aboutDescription={site.aboutDescription} />
    </div>
  )
}
