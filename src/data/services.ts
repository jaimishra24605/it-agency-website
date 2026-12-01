/**
 * Digivora — Temporary mock service data
 *
 * Replace with WordPress REST API calls in Phase 16.
 */

import type { DetailedService, ServicesSectionContent } from '@/types'

export const servicesSectionContent: ServicesSectionContent = {
  eyebrow: '01 / WHAT WE DO',
  title: 'Six disciplines. One connected vision.',
  description:
    'From strategy and design to engineering, AI automation, and growth — every discipline works together under one roof.',
  ctaLabel: 'Explore all services',
  ctaHref: '/services',
}

export const services: DetailedService[] = [
  {
    id: 1,
    slug: 'website-development',
    title: 'Website Development',
    excerpt:
      'High-performance, responsive websites and web applications built for growth.',
    icon: 'Globe',
    category: 'website-development',
    details: {
      overview:
        'Plan and build a responsive business website, online store, or web application around what your visitors need to do.',
      deliverables: [
        'Page structure and responsive interfaces',
        'Website or web application implementation',
        'Content editing setup and launch checklist',
      ],
      benefits: [
        'Give visitors clearer paths to contact, buy, or sign up',
        'Make routine content updates easier for your team',
        'Provide a consistent experience across screen sizes',
      ],
      process: [
        {
          title: 'Define the scope',
          description: 'Map the audience, priority pages, content, and any integrations.',
        },
        {
          title: 'Build and review',
          description: 'Implement the site and review representative pages and journeys with your team.',
        },
        {
          title: 'Test and hand over',
          description: 'Check responsive layouts and key interactions before launch and handover.',
        },
      ],
      faqs: [
        {
          id: 1,
          question: 'Can we keep our existing website content?',
          answer: 'We can review the current content and agree which pages to keep, revise, or migrate.',
        },
        {
          id: 2,
          question: 'Can our team make updates after launch?',
          answer: 'We can scope an editing setup for the content your team expects to update.',
        },
      ],
    },
  },
  {
    id: 2,
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    excerpt:
      'Data-driven campaigns that expand reach, generate leads and drive revenue.',
    icon: 'TrendingUp',
    category: 'digital-marketing',
    details: {
      overview:
        'Plan digital campaigns around your audience, channels, budget, and the actions you want people to take.',
      deliverables: [
        'Audience and channel planning',
        'Campaign messaging and landing page recommendations',
        'Conversion tracking and reporting plan',
      ],
      benefits: [
        'Focus the campaign budget on agreed priorities',
        'Understand which channels generate useful engagement',
        'Use campaign data to inform the next round of decisions',
      ],
      process: [
        {
          title: 'Review goals and channels',
          description: 'Confirm the offer, target audience, available budget, and what to measure.',
        },
        {
          title: 'Prepare the campaign',
          description: 'Develop messaging and set up the agreed channels, tracking, and review checkpoints.',
        },
        {
          title: 'Review performance',
          description: 'Compare activity against the agreed objectives and identify adjustments to test.',
        },
      ],
      faqs: [
        {
          id: 1,
          question: 'Is ad spend included in the quote?',
          answer: 'Media spend and service fees can be scoped separately so the budget for each is clear.',
        },
        {
          id: 2,
          question: 'Can you work with our existing ad accounts?',
          answer: 'We can assess existing accounts and agree the access and changes needed for the campaign.',
        },
      ],
    },
  },
  {
    id: 3,
    slug: 'seo-services',
    title: 'SEO Services',
    excerpt:
      'Technical SEO, content strategy and authority-building that rank you above the competition.',
    icon: 'Search',
    category: 'seo-services',
    details: {
      overview:
        'Identify technical and content changes that help search engines discover relevant pages and help visitors find the information they need.',
      deliverables: [
        'Technical and on-page SEO audit',
        'Search intent and content recommendations',
        'Prioritized implementation and measurement plan',
      ],
      benefits: [
        'Find issues that may prevent important pages from being discovered',
        'Align page content with what potential customers search for',
        'Prioritize fixes based on your site and resources',
      ],
      process: [
        {
          title: 'Audit the site',
          description: 'Review crawlability, indexing, page structure, and existing search data where available.',
        },
        {
          title: 'Prioritize improvements',
          description: 'Map search intent to key pages and agree which technical and content fixes to address.',
        },
        {
          title: 'Review the changes',
          description: 'Check implementation and define the signals to track as search engines recrawl the site.',
        },
      ],
      faqs: [
        {
          id: 1,
          question: 'How soon can we assess SEO changes?',
          answer: 'Timing varies by site, search competition, and when updated pages are crawled. We agree what to monitor before changes go live.',
        },
        {
          id: 2,
          question: 'Can you work with our existing CMS?',
          answer: 'We can review your CMS and separate changes your team can make from work that needs development.',
        },
      ],
    },
  },
  {
    id: 4,
    slug: 'ai-automation',
    title: 'AI & Automation',
    excerpt:
      'Intelligent workflows and AI integrations that eliminate repetitive work and unlock scale.',
    icon: 'Cpu',
    category: 'ai-automation',
    details: {
      overview:
        'Design automations for repetitive work and assess where AI can assist your team with appropriate review and handoffs.',
      deliverables: [
        'Workflow map and automation priorities',
        'Integrations or an AI-assisted workflow pilot',
        'Exception handling and operating documentation',
      ],
      benefits: [
        'Reduce manual handoffs where steps can be automated',
        'Make responsibilities clear when a person needs to review an output',
        'Give your team a repeatable way to monitor the workflow',
      ],
      process: [
        {
          title: 'Map the workflow',
          description: 'Identify inputs, handoffs, exceptions, and data access needs.',
        },
        {
          title: 'Build a pilot',
          description: 'Connect the agreed tools and test the workflow with representative cases.',
        },
        {
          title: 'Review and roll out',
          description: 'Confirm how exceptions and approvals are handled before the team takes over.',
        },
      ],
      faqs: [
        {
          id: 1,
          question: 'Can you connect tools we already use?',
          answer: 'We can review their integration options and access requirements during scoping.',
        },
        {
          id: 2,
          question: 'Can a person approve AI-generated outputs?',
          answer: 'Yes. Approval steps can be built into workflows where your team needs to check an output before it is used.',
        },
      ],
    },
  },
  {
    id: 5,
    slug: 'graphic-design-branding',
    title: 'Graphic Design & Branding',
    excerpt:
      'Distinctive visual identities and brand systems that make a lasting first impression.',
    icon: 'Palette',
    category: 'graphic-design-branding',
    details: {
      overview:
        'Develop a visual identity and practical design assets that reflect how your business wants to present itself across channels.',
      deliverables: [
        'Visual direction and identity design',
        'Color, typography, and usage guidance',
        'Design files and assets for agreed channels',
      ],
      benefits: [
        'Present a consistent identity across customer touchpoints',
        'Make new materials easier to produce with shared guidelines',
        'Give your team a clear basis for design decisions',
      ],
      process: [
        {
          title: 'Define the direction',
          description: 'Discuss the audience, positioning, existing materials, and where the identity will appear.',
        },
        {
          title: 'Develop the identity',
          description: 'Review visual concepts and refine the agreed direction through feedback.',
        },
        {
          title: 'Prepare the assets',
          description: 'Export agreed formats and document how to use the identity across channels.',
        },
      ],
      faqs: [
        {
          id: 1,
          question: 'Can you refresh our existing brand?',
          answer: 'Yes. We can agree which existing elements to retain and where a refresh would help.',
        },
        {
          id: 2,
          question: 'Which file formats do we receive?',
          answer: 'We agree on formats during scoping based on how your team plans to use the assets.',
        },
      ],
    },
  },
  {
    id: 6,
    slug: 'software-it-solutions',
    title: 'Software & IT Solutions',
    excerpt:
      'Custom software, system integrations and IT infrastructure tailored to your business.',
    icon: 'Code2',
    category: 'software-it-solutions',
    details: {
      overview:
        'Scope custom software, system integrations, or IT improvements around the way your teams and existing tools work together.',
      deliverables: [
        'Technical discovery and requirements',
        'Agreed software features or system integrations',
        'Testing notes and technical handover documentation',
      ],
      benefits: [
        'Fit tools to the workflows your team relies on',
        'Reduce duplicate data entry where systems can share information',
        'Make the agreed solution easier to operate and maintain',
      ],
      process: [
        {
          title: 'Review current systems',
          description: 'Document workflows, dependencies, permissions, and integration constraints.',
        },
        {
          title: 'Develop and validate',
          description: 'Build the agreed features in stages and test key workflows with your team.',
        },
        {
          title: 'Prepare for rollout',
          description: 'Review migration, training, and operational documentation with the people running the system.',
        },
      ],
      faqs: [
        {
          id: 1,
          question: 'Can you integrate with an existing system?',
          answer: 'We assess available interfaces, permissions, and data formats before estimating the integration.',
        },
        {
          id: 2,
          question: 'Can we start with one workflow?',
          answer: 'Yes. An initial scope can focus on one workflow and identify what further work would depend on.',
        },
      ],
    },
  },
]
