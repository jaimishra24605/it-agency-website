import { useFaqs, usePackages, useServices, useSite } from '@/hooks/useCms'
import AboutSection from '@/components/AboutSection'
import CTASection from '@/components/CTASection'
import FAQSection from '@/components/FAQSection'
import HeroSection from '@/components/HeroSection'
import PricingSection from '@/components/PricingSection'
import ProcessSection from '@/components/ProcessSection'
import ServicesSection from '@/components/ServicesSection'
import TrustSection from '@/components/TrustSection'
import { aboutSectionContent } from '@/data/about'
import { faqSectionContent } from '@/data/faq'
import { pricingSectionContent } from '@/data/pricing'
import { processSectionContent } from '@/data/process'
import { servicesSectionContent } from '@/data/services'
import { trustSectionContent } from '@/data/trust'

/**
 * HomePage — Production Homepage
 *
 * Phase 05: Hero section implemented.
 * Phase 06: Services showcase section appended.
 * Phase 07: Portfolio architecture preserved (PortfolioSection, ProjectCard,
 *           and src/data/portfolio.ts) and hidden until real client projects exist.
 * Phase 08: About & Process sections appended.
 * Phase 09: Pricing & Trust sections appended.
 * Phase 10: FAQ & CTA sections appended.
 */
export default function HomePage() {
  const services = useServices()
  const packages = usePackages()
  const faqs = useFaqs()
  const { hero, cta } = useSite()
  return (
    <div className="flex flex-col">
      <HeroSection content={hero} />
      <ServicesSection content={servicesSectionContent} state={services} />
      <AboutSection content={aboutSectionContent} />
      <ProcessSection content={processSectionContent} />
      <PricingSection
        content={pricingSectionContent}
        state={packages}
      />
      <TrustSection content={trustSectionContent} />
      <FAQSection content={faqSectionContent} faqs={faqs.data ?? []} state={faqs} />
      <CTASection content={cta} />
    </div>
  )
}
