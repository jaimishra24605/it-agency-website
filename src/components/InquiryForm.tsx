import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import InquiryField from '@/components/InquiryField'
import Button from '@/components/Button'
import CmsStatus from '@/components/CmsStatus'
import { usePackages, useServices } from '@/hooks/useCms'
import { submitInquiry } from '@/lib/api'
import type { Inquiry, InquiryKind } from '@/types/inquiry'

const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
const zones = [...new Set([localZone, 'UTC', ...Intl.supportedValuesOf('timeZone')])]

function currentMinute(timezone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts()
  const part = (name: string) => parts.find((item) => item.type === name)?.value
  return `${part('year')}-${part('month')}-${part('day')}T${part('hour')}:${part('minute')}`
}

export default function InquiryForm({ kind, params }: { kind: InquiryKind; params: URLSearchParams }) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState('')
  const [pending, setPending] = useState(false)
  const inFlight = useRef(false)
  const lastAttempt = useRef<{ payload: string; key: string } | undefined>(undefined)
  const isQuote = kind === 'quotation'
  const isCall = kind === 'consultation'
  const services = useServices()
  const pricingPackages = usePackages(isQuote)
  const serviceOptions = services.data ?? []
  const messageName = { contact: 'message', quotation: 'description', consultation: 'topic' }[kind]

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (inFlight.current) return
    const form = event.currentTarget
    const values = new FormData(form)
    const value = (name: string) => String(values.get(name) ?? '').trim()
    const problems: Record<string, string> = {}
    for (const control of form.elements) {
      if (!(control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement)) continue
      if (!control.validity.valid || (control.required && !control.value.trim())) {
        problems[control.name] = control.validationMessage || 'Please complete this field.'
      }
    }
    const selected = values.getAll('services').map(String)
    if (isQuote && serviceOptions.length && !selected.length) problems.services = 'Choose at least one service.'
    if (isCall && value('date') && value('time') && value('timezone')
      && value('date') + 'T' + value('time') <= currentMinute(value('timezone'))) {
      problems.date = 'Choose a future date and time in your selected timezone.'
    }
    setErrors(problems)
    if (Object.keys(problems).length) {
      setStatus('Please review the highlighted fields.')
      const first = Array.from(form.elements).find((el) => el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement ? !!problems[el.name] : false)
      if (first instanceof HTMLElement) first.focus()
      return
    }
    const contact = { name: value('name'), email: value('email'), phone: value('phone') || undefined, company: value('company') || undefined, consent: true as const }
    let inquiry: Inquiry
    if (kind === 'quotation') {
      inquiry = { ...contact, kind, services: selected, package: value('package') || undefined, budget: value('budget') || undefined, timeline: value('timeline'), description: value('description') }
    } else if (kind === 'consultation') {
      inquiry = { ...contact, kind, date: value('date'), time: value('time'), timezone: value('timezone'), service: value('service') || undefined, topic: value('topic') }
    } else {
      inquiry = { ...contact, kind, service: value('service') || undefined, message: value('message') }
    }
    inFlight.current = true
    setPending(true)
    setStatus('Submitting your request…')
    try {
      const payload = JSON.stringify(inquiry)
      if (lastAttempt.current?.payload !== payload) {
        lastAttempt.current = { payload, key: crypto.randomUUID() }
      }
      const result = await submitInquiry(inquiry, lastAttempt.current.key, String(values.get('website') ?? ''))
      if (!result.ok) {
        if (result.field) setErrors({ [result.field]: result.message })
        setStatus(result.field ? 'Please review the highlighted field. ' + result.message : result.message)
        return
      }
      form.reset()
      lastAttempt.current = undefined
      const confirmation = isCall ? 'Consultation request received. We’ll follow up about availability.' : 'Inquiry received.'
      setStatus(`${confirmation} Reference ${result.reference}.`)
    } catch {
      setStatus('We could not submit your inquiry. Your entries are still here.')
    } finally {
      inFlight.current = false
      setPending(false)
    }
  }

  return (
    <form className="inquiry-form" noValidate onSubmit={handleSubmit}>
      {isCall && <p className="inquiry-notice">Choose a preferred time and we’ll follow up about availability.</p>}
      <div hidden>
        <label htmlFor="inquiry-website">Leave this field empty</label>
        <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <fieldset disabled={pending}><legend>Your details</legend>
        <div className="inquiry-grid">
          <InquiryField name="name" label="Name" required autoComplete="name" maxLength={120} error={errors.name} />
          <InquiryField name="email" label="Email" type="email" required autoComplete="email" maxLength={254} error={errors.email} />
          <InquiryField name="phone" label="Phone" type="tel" autoComplete="tel" maxLength={60} error={errors.phone} />
          <InquiryField name="company" label="Company" autoComplete="organization" maxLength={160} error={errors.company} />
        </div>
      </fieldset>
      <fieldset disabled={pending}><legend>{isQuote ? 'Project brief' : isCall ? 'Your preferred session' : 'Your message'}</legend>
        {!isQuote && <>
          <CmsStatus state={services} label="service options" empty={!serviceOptions.length ? 'No services are currently listed.' : undefined}
            className={services.data === undefined ? 'min-h-20' : undefined} />
          {services.data && <InquiryField name="service" label="Service" type="select" error={errors.service} initial={serviceOptions.find(s => s.slug === params.get('service'))?.slug || ''}>
            <option value="">Choose a service</option>{serviceOptions.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </InquiryField>}
        </>}
        {isQuote && <>
          <CmsStatus state={pricingPackages} label="project categories" empty={!pricingPackages.data?.length ? 'No project categories are currently listed.' : undefined}
            className={pricingPackages.data === undefined ? 'min-h-20' : undefined} />
          {pricingPackages.data && <InquiryField name="package" label="Project category" type="select" error={errors.package} initial={pricingPackages.data.find(p => p.slug === params.get('package'))?.slug || ''}>
            <option value="">Choose a category</option>{pricingPackages.data.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </InquiryField>}
          <fieldset className="service-choices" aria-describedby={errors.services ? 'services-error' : undefined}><legend>Selected services</legend>
            <CmsStatus state={services} label="service options" empty={!serviceOptions.length ? 'No services are currently listed.' : undefined}
            className={services.data === undefined ? 'min-h-20' : undefined} />
            {serviceOptions.map(s => <label key={s.slug}><input type="checkbox" name="services" value={s.slug} defaultChecked={params.getAll('service').includes(s.slug)} />{s.title}</label>)}
          </fieldset>
          {errors.services && <small className="field-error" id="services-error">{errors.services}</small>}
          <div className="inquiry-grid">
            <InquiryField name="budget" label="Budget range and currency" maxLength={160} error={errors.budget} />
            <InquiryField name="timeline" label="Expected timeline" required maxLength={160} error={errors.timeline} />
          </div>
        </>}
        {isCall && <>
          <div className="inquiry-grid">
            <InquiryField name="date" label="Preferred date" type="date" required error={errors.date} />
            <InquiryField name="time" label="Preferred time" type="time" required error={errors.time} />
          </div>
          <InquiryField name="timezone" label="Timezone" type="select" initial={localZone} required error={errors.timezone}>
            {zones.map(zone => <option key={zone}>{zone}</option>)}
          </InquiryField>
        </>}
        <InquiryField name={messageName} label={isQuote ? 'Project description' : isCall ? 'Discussion topic' : 'Message'} type="textarea" required error={errors[messageName]} />
      </fieldset>
      <label className="inquiry-consent"><input type="checkbox" name="consent" required disabled={pending} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-error' : undefined} />
        I agree to the use of these details to respond to this inquiry.</label>
      {errors.consent && <small id="consent-error" className="field-error">{errors.consent}</small>}
      <Button type="submit" disabled={pending}>{pending ? 'Submitting…' : 'Submit request'}</Button>
      <p role="status" aria-live="polite">{status}</p>
    </form>
  )
}
