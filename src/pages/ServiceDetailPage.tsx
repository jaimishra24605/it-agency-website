import { ArrowLeft, Check } from 'lucide-react'
import { useParams } from 'react-router-dom'
import Button from '@/components/Button'
import CTASection from '@/components/CTASection'
import FAQSection from '@/components/FAQSection'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import PageIntro from '@/components/PageIntro'
import CmsStatus from '@/components/CmsStatus'
import { useServices, useSite } from '@/hooks/useCms'

const faqContent = {
  eyebrow: 'FAQ',
  title: 'Frequently asked questions',
  description: '',
}

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const services = useServices()
  const { header } = useSite()
  const service = services.data?.find((item) => item.slug === slug)

  if (!service && services.data === undefined) {
    return (
      <div className="min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)]">
        <PageIntro title="Service" description="">
          <CmsStatus state={services} label="service details" className="min-h-24" />
          <Button to="/services" variant="outline">View all services</Button>
        </PageIntro>
      </div>
    )
  }

  if (!service) {
    return (
      <div className="min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)]">
        <PageIntro title="Service not found" description="This service is unavailable. Browse the services currently offered.">
          <Button to="/services">
            <ArrowLeft size={16} aria-hidden="true" />
            View all services
          </Button>
        </PageIntro>
      </div>
    )
  }

  const { overview, deliverables, benefits, process, faqs } = service.details
  const quoteLink = new URL(header.href, window.location.origin)
  if (['/contact', '/quotation', '/consultation'].includes(quoteLink.pathname)) {
    quoteLink.searchParams.set('service', service.slug)
  }
  const scope = [
    { title: 'What we can deliver', items: deliverables },
    { title: 'Business benefits', items: benefits },
  ]

  return (
    <div className="min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)]">
      <PageIntro title={service.title} description={overview}>
        <Button to="/services" variant="outline">
          <ArrowLeft size={16} aria-hidden="true" />
          All services
        </Button>
      </PageIntro>

      {services.status === 'error' && <Section spacing="compact"><CmsStatus state={services} label="service details" /></Section>}

      <Section background="secondary" topDivider aria-label="Deliverables and benefits">
        <div className="grid gap-6 md:grid-cols-2">
          {scope.map(({ title, items }) => (
            <div key={title} className="rounded-2xl border border-brand-border bg-brand-bg p-6 sm:p-8">
              <SectionHeading title={title} />
              <ul className="mt-6 space-y-4 text-brand-muted">
                {items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section background="light" aria-label="How we work">
        <SectionHeading title="How we work" tone="light" />
        <ol className="mt-10 grid list-decimal gap-6 marker:font-semibold marker:text-brand-dark md:grid-cols-3">
          {process.map((step, index) => (
            <li key={index} className="ml-6 border-l border-brand-dark/20 pl-4">
              <h3 className="text-xl text-brand-dark">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-brand-dark/80">{step.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {faqs.length > 0 && <FAQSection key={service.id} content={faqContent} faqs={faqs} />}

      <CTASection
        content={{
          heading: 'Request a project quote',
          description: `Share your goals, timeline, and requirements for ${service.title}.`,
          buttonLabel: header.label,
          buttonHref: quoteLink.pathname + quoteLink.search + quoteLink.hash,
        }}
      />
    </div>
  )
}
