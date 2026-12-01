interface InquiryContact {
  name: string
  email: string
  phone?: string
  company?: string
  consent: true
}

export type Inquiry = InquiryContact & (
  | { kind: 'contact'; service?: string; message: string }
  | { kind: 'quotation'; services: string[]; package?: string; description: string; budget?: string; timeline: string }
  | { kind: 'consultation'; date: string; time: string; timezone: string; service?: string; topic: string }
)

export type InquiryKind = Inquiry['kind']
