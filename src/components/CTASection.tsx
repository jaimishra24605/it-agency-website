import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '@/components/Container'
import type { CTASectionContent } from '@/types'

interface CTASectionProps {
  content: CTASectionContent
}

/**
 * CTASection — High-contrast conversion band
 * matching the approved Figma design.
 */
export default function CTASection({ content }: CTASectionProps) {
  return (
    <section
      id="cta"
      aria-label={content.heading}
      className="bg-brand-accent py-12 text-brand-dark md:py-16"
    >
      <Container>
        <div className="flex flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">

          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-brand-dark! sm:text-5xl lg:text-[67px]">
              {content.heading}
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-brand-dark md:text-xl">
              {content.description}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to={content.buttonHref}
              className="inline-flex min-h-15.5 w-full items-center justify-center gap-3 rounded-lg bg-brand-dark px-8 text-lg font-semibold text-brand-text! shadow-sm transition-colors duration-200 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-accent motion-reduce:transition-none sm:w-auto lg:min-w-62.5"
            >
              {content.buttonLabel}
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </div>

        </div>
      </Container>
    </section>
  )
}



