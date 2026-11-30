import AboutSection from '@/components/AboutSection'
import HeroSection from '@/components/HeroSection'
import ProcessSection from '@/components/ProcessSection'
import ServicesSection from '@/components/ServicesSection'
import { aboutSectionContent } from '@/data/about'
import { heroContent } from '@/data/hero'
import { processSectionContent } from '@/data/process'
import { services, servicesSectionContent } from '@/data/services'

/**
 * HomePage — Production Homepage
 *
 * Phase 05: Hero section implemented.
 * Phase 06: Services showcase section appended.
 * Phase 07: Portfolio architecture preserved (PortfolioSection, ProjectCard,
 *           and src/data/portfolio.ts) and hidden until real client projects exist.
 * Phase 08: About & Process sections appended.
 * Remaining sections (Pricing, FAQ, CTA) will be added in Phases 09–10.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection content={heroContent} />
      <ServicesSection content={servicesSectionContent} services={services} />
      <AboutSection content={aboutSectionContent} />
      <ProcessSection content={processSectionContent} />
    </div>
  )
}
