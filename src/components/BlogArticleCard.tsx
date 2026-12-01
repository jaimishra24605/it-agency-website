import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import BlogPostMetadata from '@/components/BlogPostMetadata'
import type { BlogPost } from '@/types'

export default function BlogArticleCard({ post }: { post: BlogPost }) {
  return (
    <article className="grid min-w-0 gap-2 md:grid-cols-[minmax(10rem,1fr)_minmax(0,2fr)]">
      <BlogPostMetadata category={post.category} publishedAt={post.publishedAt} />
      <h2 className="text-2xl font-bold tracking-tight text-brand-text">
        <Link
          to={`/blog/${encodeURIComponent(post.slug)}`}
          className="inline-flex items-baseline gap-2 rounded-sm hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
        >
          {post.title}
          <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
        </Link>
      </h2>
      <p className="md:col-start-2 leading-relaxed text-brand-muted">{post.excerpt}</p>
    </article>
  )
}
