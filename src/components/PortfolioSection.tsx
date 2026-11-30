import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectCard from '@/components/ProjectCard'
import Section from '@/components/Section'
import SectionHeading from '@/components/SectionHeading'
import type { PortfolioSectionContent, Project } from '@/types'

interface PortfolioSectionProps {
  content: PortfolioSectionContent
  projects: Project[]
}

/**
 * PortfolioSection — Selected concept projects showcase on light surface (#F1F3F8).
 *
 * Uses `Section` (`background="light"`), `SectionHeading` (`tone="light"`),
 * a two-column desktop / single-column mobile grid, and a CTA to `/portfolio`.
 */
export default function PortfolioSection({
  content,
  projects,
}: PortfolioSectionProps) {
  if (projects.length === 0) {
    return null
  }

  return (
    <Section
      id="portfolio"
      background="light"
      spacing="default"
      aria-label={content.title}
    >
      {/* ── Section Header & CTA ────────────────────────────── */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
          align="left"
          tone="light"
        />

        <Link
          to={content.ctaHref}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-brand-dark/15 bg-white px-5 text-sm font-semibold text-brand-dark transition-all duration-200 hover:border-brand-dark hover:bg-brand-dark hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light motion-reduce:transition-none lg:self-auto"
        >
          {content.ctaLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      {/* ── Concept Projects Grid (2 desktop, 1 mobile) ─────── */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
