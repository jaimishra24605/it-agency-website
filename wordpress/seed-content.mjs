import { writeFileSync } from 'node:fs'
import { faqs } from '../src/data/faq.ts'
import { pricingPackages } from '../src/data/pricing.ts'
import { services } from '../src/data/services.ts'

const output = process.argv[2]
if (!output) {
  throw new Error('Usage: node wordpress/seed-content.mjs <output.json>')
}

const content = {
  digivora_service: services.map(({ id, slug, title, excerpt, icon, category, details }) => ({
    slug,
    title,
    excerpt,
    content: details.overview,
    order: id,
    fields: {
      icon,
      category,
      deliverables: details.deliverables,
      benefits: details.benefits,
      process: details.process,
      faqs: details.faqs.map(({ question, answer }) => ({ question, answer })),
    },
  })),
  digivora_package: pricingPackages.map(({ id, slug, name, description, ...fields }) => ({
    slug,
    title: name,
    excerpt: description,
    order: id,
    fields,
  })),
  digivora_faq: faqs.map(({ id, question, answer, category }) => ({
    slug: 'faq-' + id,
    title: question,
    content: answer,
    order: id,
    fields: category ? { category } : {},
  })),
}

writeFileSync(output, JSON.stringify(content, null, 2) + '\n')
