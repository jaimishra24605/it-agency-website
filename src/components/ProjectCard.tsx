import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

/**
 * ProjectCard — Portfolio concept card linking to `/portfolio/:slug`.
 *
 * Designed for light sections (`#F1F3F8`) with dark typography (`#101727`),
 * preserving the 630:345 artwork aspect ratio and clear Concept Project labeling.
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-dark/10 bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-dark/25 hover:shadow-[0_20px_48px_color-mix(in_srgb,#101727_10%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 focus-visible:ring-offset-brand-light motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* ── Artwork Frame (630:345) ───────────────────────────── */}
      <div className="relative aspect-[630/345] w-full overflow-hidden bg-brand-bg">
        <img
          src={project.coverImage}
          alt={`${project.title} — ${project.category} concept preview`}
          width={630}
          height={345}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {project.isDemo && (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full border border-brand-accent/40 bg-brand-bg/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-accent backdrop-blur-sm">
            Concept Project
          </span>
        )}
      </div>

      {/* ── Card Content ──────────────────────────────────────── */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-dark/60">
              {project.category}
            </span>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-dark/12 bg-brand-light text-brand-dark transition-all duration-200 group-hover:border-brand-dark group-hover:bg-brand-dark group-hover:text-brand-text motion-reduce:transition-none">
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
              />
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-dark">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-brand-dark/70">
            {project.excerpt}
          </p>
        </div>

        {/* ── Tags ────────────────────────────────────────────── */}
        {project.tags.length > 0 && (
          <ul
            className="mt-5 flex flex-wrap gap-2 border-t border-brand-dark/8 pt-4"
            aria-label={`${project.title} capabilities`}
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md bg-brand-light px-2.5 py-1 text-xs font-medium text-brand-dark/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  )
}
