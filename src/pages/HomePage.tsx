import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import { heroContent } from '@/data/hero'
import { services, servicesSectionContent } from '@/data/services'

/**
 * HomePage — Production Homepage
 *
 * Phase 05: Hero section implemented.
 * Phase 06: Services showcase section appended.
 * Remaining sections (Portfolio, About, Pricing, FAQ, CTA)
 * will be added in Phases 07–10.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection content={heroContent} />
      <ServicesSection content={servicesSectionContent} services={services} />
    </div>
  )
}
