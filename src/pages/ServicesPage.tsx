import CTASection from '@/components/CTASection'
import Section from '@/components/Section'
import ServiceCard from '@/components/ServiceCard'
import PageIntro from '@/components/PageIntro'
import CmsStatus from '@/components/CmsStatus'
import { useServices, useSite } from '@/hooks/useCms'

export default function ServicesPage() {
  const services = useServices()
  const { header } = useSite()
  return (
    <>
      <PageIntro
        title="Services"
        description="Explore web development, digital marketing, SEO, AI automation, branding, and software services for your business."
      />

      <Section background="secondary" topDivider aria-labelledby="service-disciplines">
        <h2 id="service-disciplines" className="sr-only">Service disciplines</h2>
        <CmsStatus state={services} label="services" empty={!services.data?.length ? 'No services are currently listed.' : undefined}
          className={services.data === undefined ? 'min-h-[48rem] md:min-h-[39rem] lg:min-h-[30rem]' : 'mb-5'} />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.data?.map((service, index) => (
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
          buttonLabel: header.label,
          buttonHref: header.href,
        }}
      />
    </>
  )
}
