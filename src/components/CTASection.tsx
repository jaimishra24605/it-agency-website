// import { ArrowRight } from 'lucide-react'
// import { Link } from 'react-router-dom'
// import Container from '@/components/Container'
// import type { CTASectionContent } from '@/types'

// interface CTASectionProps {
//   content: CTASectionContent
// }

// /**
//  * CTASection — High-contrast lime (#D8FA82) conversion band with dark (#101727) typography.
//  *
//  * Matches the approved Figma layout: 67px desktop heading on the left
//  * and dark action button on the right within the 1280px container.
//  */
// export default function CTASection({ content }: CTASectionProps) {
//   return (
//     <section
//       id="cta"
//       aria-label={content.heading}
//       className="bg-brand-accent py-16 text-brand-dark md:py-24"
//     >
//       <Container>
//         <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
//           <div className="max-w-3xl">
//             <h2 className="text-4xl font-bold leading-[1.06] tracking-tight text-brand-dark sm:text-5xl lg:text-[67px]">
//               {content.heading}
//             </h2>

//             <p className="mt-4 text-lg leading-relaxed text-brand-dark/80 md:text-xl">
//               {content.description}
//             </p>
//           </div>

//           <div className="shrink-0">
//             <Link
//               to={content.buttonHref}
//               className="inline-flex h-13 items-center justify-center gap-2.5 rounded-xl bg-brand-dark px-7 text-base font-semibold text-brand-text shadow-sm transition-all duration-200 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-accent motion-reduce:transition-none"
//             >
//               {content.buttonLabel}
//               <ArrowRight size={18} aria-hidden="true" />
//             </Link>
//           </div>
//         </div>
//       </Container>
//     </section>
//   )
// }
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



