import HeroSection from '@/components/HeroSection'
import { heroContent } from '@/data/hero'

/**
 * HomePage — Production Homepage
 *
 * Phase 05: Hero section implemented.
 * Remaining sections (Services, Portfolio, About, Pricing, FAQ, CTA)
 * will be added in Phases 06–10.
 */
export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection content={heroContent} />
    </div>
  )
}
