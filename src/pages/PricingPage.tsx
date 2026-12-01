import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '@/components/PageIntro'
import Section from '@/components/Section'
import StudioArtwork from '@/components/StudioArtwork'
import { pricingPackages, pricingPageContent } from '@/data/pricing'
import { trustSectionContent } from '@/data/trust'
import { brand } from '@/lib/brand'

export default function PricingPage() {
  return (
    <div className="studio-page studio-pricing">
      <PageIntro title="Pricing" description="See how we scope and quote website, e-commerce, and custom software projects."
        headline={<>What goes into <em>your quote?</em></>} visual={<StudioArtwork shape="layers" />} />
      <Section spacing="compact" aria-label="Project categories">
        <h2 className="studio-statement">Choose your project scope.</h2>
        <div className="scope-menu">
          {pricingPackages.map((pkg) => (
            <article key={pkg.id} className="scope-row">
              <div><p className="studio-label">{pkg.price}</p><h3>{pkg.name}</h3></div>
              <div><p>{pkg.description}</p>
                <details><summary>Included scope</summary>
                  <ul>{pkg.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                </details>
              </div>
              <Link className="scope-link" to={pkg.ctaHref} aria-label={`Request a quote for ${pkg.name}`}>
                Request a quote <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <div className="studio-close">
          <div><h2>Scope and payment terms</h2><p>{pricingPageContent.note}</p></div>
          <a className="scope-link" href={`mailto:${brand.email}`}>Discuss your quote <ArrowUpRight size={17} /></a>
        </div>
        <div className="terms-list">{trustSectionContent.pillars.map((pillar) => (
          <details key={pillar.id}><summary>{pillar.title}</summary><p>{pillar.description}</p></details>
        ))}</div>
      </Section>
    </div>
  )
}
