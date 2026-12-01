import type { BlogPost } from '@/types'

const publicationDateFormat = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeZone: 'UTC',
})

export default function BlogPostMetadata({
  category,
  publishedAt,
}: Pick<BlogPost, 'category' | 'publishedAt'>) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-brand-muted">
      {category && <span className="font-semibold text-brand-accent">{category}</span>}
      <time dateTime={publishedAt}>{publicationDateFormat.format(new Date(publishedAt))}</time>
    </p>
  )
}
