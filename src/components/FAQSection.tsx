import CmsStatus from '@/components/CmsStatus'
import type { CmsState } from '@/hooks/useCms'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import type { FAQ, FAQSectionContent } from '@/types'

interface FAQSectionProps {
  content: FAQSectionContent
  faqs: FAQ[]
  state?: CmsState<FAQ[]> & { retry: () => void }
}

/**
 * FAQSection — Minimal accessible accordion on primary dark surface (#080B15).
 */
export default function FAQSection({ content, faqs, state }: FAQSectionProps) {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggleItem = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <Section
      id="faq"
      background="primary"
      spacing="default"
      topDivider
      aria-label={content.title}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
            align="left"
          />
        </div>

        <div className="divide-y divide-brand-border border-y border-brand-border lg:col-span-7">
          {state && <CmsStatus state={state} label="FAQs" empty={!faqs.length ? 'No FAQs are currently listed.' : undefined}
            className={state.data === undefined ? 'min-h-60 py-5' : 'py-5'} />}
          {faqs.map((item) => {
            const isOpen = openId === item.id
            const buttonId = `faq-trigger-${item.id}`
            const panelId = `faq-panel-${item.id}`

            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-brand-text transition-colors duration-200 hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg motion-reduce:transition-none sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 text-brand-muted transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen ? 'rotate-180 text-brand-accent' : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-relaxed text-brand-muted sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
