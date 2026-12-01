import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '@/components/PageIntro'
import Section from '@/components/Section'
import StudioArtwork from '@/components/StudioArtwork'
import CmsStatus from '@/components/CmsStatus'
import { usePackages } from '@/hooks/useCms'
import { pricingPageContent } from '@/data/pricing'
import { trustSectionContent } from '@/data/trust'

export default function PricingPage() {
  const packages = usePackages()
  return (
    <div className="studio-page studio-pricing">
      <PageIntro title="Pricing" description="See how we scope and quote website, e-commerce, and custom software projects."
        headline={<>What goes into <em>your quote?</em></>} visual={<StudioArtwork shape="layers" />} />
      <Section spacing="compact" aria-label="Project categories">
        <h2 className="studio-statement">Choose your project scope.</h2>
        <div className="scope-menu">
          <CmsStatus state={packages} label="pricing packages" empty={!packages.data?.length ? 'No pricing packages are currently listed.' : undefined}
            className={packages.data === undefined ? 'min-h-[35rem] py-5 sm:min-h-[30rem] lg:min-h-[24rem]' : 'py-5'} />
          {packages.data?.map((pkg) => (
            <article key={pkg.id} className="scope-row">
              <div><p className="studio-label">{pkg.price}</p><h3>{pkg.name}</h3></div>
              <div><p>{pkg.description}</p>
                <details><summary>Included scope</summary>
                  <ul>{pkg.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul>
                </details>
              </div>
              <Link className="scope-link" to={pkg.ctaHref} aria-label={`${pkg.ctaLabel} for ${pkg.name}`}>
                {pkg.ctaLabel} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <div className="studio-close">
          <div><h2>Scope and payment terms</h2><p>{pricingPageContent.note}</p></div>
          <Link className="scope-link" to="/quotation">Discuss your quote <ArrowUpRight size={17} /></Link>
        </div>
        <div className="terms-list">{trustSectionContent.pillars.map((pillar) => (
          <details key={pillar.id}><summary>{pillar.title}</summary><p>{pillar.description}</p></details>
        ))}</div>
      </Section>
    </div>
  )
}
