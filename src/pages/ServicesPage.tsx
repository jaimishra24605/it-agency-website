import CTASection from '@/components/CTASection'
import Section from '@/components/Section'
import ServiceCard from '@/components/ServiceCard'
import ServicePageIntro from '@/components/ServicePageIntro'
import { headerCta } from '@/data/navigation'
import { services } from '@/data/services'

export default function ServicesPage() {
  return (
    <>
      <ServicePageIntro
        title="Services"
        description="Explore web development, digital marketing, SEO, AI automation, branding, and software services for your business."
      />

      <Section background="secondary" topDivider aria-labelledby="service-disciplines">
        <h2 id="service-disciplines" className="sr-only">Service disciplines</h2>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <li key={service.id}>
              <ServiceCard service={service} index={index} />
            </li>
          ))}
        </ul>
      </Section>

      <CTASection
        content={{
          heading: 'Request a project quote',
          description: 'Tell us what you want to build or improve so we can discuss scope and next steps.',
          buttonLabel: headerCta.label,
          buttonHref: headerCta.href,
        }}
      />
    </>
  )
}
