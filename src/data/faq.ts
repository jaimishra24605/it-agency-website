/**
 * Digivora — FAQ content (CMS-ready)
 *
 * Replace with WordPress REST API calls in Phase 16.
 */

import type { FAQ, FAQSectionContent } from '@/types'

export const faqSectionContent: FAQSectionContent = {
  eyebrow: '06 / FAQ',
  title: 'Common questions, clear answers.',
  description:
    'Everything you need to know about how we scope, price, build, and support your project.',
}

export const faqs: FAQ[] = [
  {
    id: 1,
    question: 'How does your custom quotation pricing work?',
    answer:
      'Every project is quoted based on its actual requirements, pages, integrations, and complexity. After a short discovery call, we share a clear, itemized proposal with no hidden fees.',
  },
  {
    id: 2,
    question: 'What happens during the discovery and planning stage?',
    answer:
      'We review your business goals, target audience, technical needs, and timeline. From there, we define the project scope, deliverables, and milestone schedule before development begins.',
  },
  {
    id: 3,
    question: 'How will I track progress while my project is being built?',
    answer:
      'We work in structured milestones with regular check-ins and staging previews, so you can review real progress and share feedback at each stage.',
  },
  {
    id: 4,
    question: 'Do I own the website, source code, and accounts after launch?',
    answer:
      'Yes. You retain 100% ownership of your source code, domain, hosting, and content accounts, along with clean handover documentation.',
  },
  {
    id: 5,
    question: 'Can you integrate a CMS like WordPress for content updates?',
    answer:
      'Yes. We build modern frontends that pair cleanly with headless WordPress or other content workflows so your team can update pages, services, and articles easily.',
  },
  {
    id: 6,
    question: 'What kind of post-launch support do you provide?',
    answer:
      'Every engagement includes an agreed post-launch handover and support window for bug fixes, stability checks, and guidance—with optional ongoing maintenance if needed.',
  },
]
