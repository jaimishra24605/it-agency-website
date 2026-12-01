import { Navigate, NavLink, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Layers, MessageSquare } from 'lucide-react'
import PageIntro from '@/components/PageIntro'
import Section from '@/components/Section'
import InquiryForm from '@/components/InquiryForm'
import type { InquiryKind } from '@/types/inquiry'
import '@/styles/inquiry.css'

const flows = {
  contact: { label: 'Contact', title: 'Start a', emphasis: 'conversation.', description: 'Tell us what you have in mind and where you could use our help.', icon: MessageSquare },
  quotation: { label: 'Quotation', title: 'Scope your', emphasis: 'project.', description: 'Share the services, timing, and constraints that should shape your quotation.', icon: Layers },
  consultation: { label: 'Consultation', title: 'Plan a', emphasis: 'conversation.', description: 'Suggest a time and topic. Your preference is a request and requires confirmation before a meeting is booked.', icon: CalendarDays },
}

export default function InquiryPage({ kind }: { kind: InquiryKind }) {
  const [params] = useSearchParams()
  if (kind === 'contact' && (params.has('service') || params.has('package'))) {
    return <Navigate replace to={'/quotation?' + params.toString()} />
  }
  const flow = flows[kind]
  const Icon = flow.icon
  return (
    <div className={'inquiry-page inquiry-' + kind}>
      <PageIntro title={flow.label} description={flow.description} headline={<>{flow.title} <em>{flow.emphasis}</em></>}
        visual={<div className="inquiry-print" aria-hidden="true"><i /><i /><i /><Icon /></div>} />
      <Section spacing="compact" topDivider aria-label={flow.label + ' request'}>
        <div className="inquiry-layout">
          <nav aria-label="Inquiry type">{Object.entries(flows).map(([slug, item]) => (
            <NavLink key={slug} to={'/' + slug}>{item.label}<ArrowUpRight size={16} aria-hidden="true" /></NavLink>
          ))}</nav>
          <InquiryForm key={kind + params.toString()} kind={kind} params={params} />
        </div>
      </Section>
    </div>
  )
}
