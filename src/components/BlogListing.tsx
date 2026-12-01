import CmsStatus from '@/components/CmsStatus'
import type { CmsState } from '@/hooks/useCms'
import BlogArticleCard from '@/components/BlogArticleCard'
import Section from '@/components/Section'
import { Link } from 'react-router-dom'
import type { BlogPost } from '@/types'

export default function BlogListing({ state }: { state: CmsState<BlogPost[]> & { retry: () => void } }) {
  const posts = state.data ?? []
  return (
    <Section spacing="compact" aria-label="Blog articles">
      <CmsStatus state={state} label="articles" className={state.data === undefined ? 'journal-empty min-h-36' : 'mb-5'} />
      {posts.length ? (
        <ul className="journal-list">
          {posts.map((post) => (
            <li key={post.id}>
              <BlogArticleCard post={post} />
            </li>
          ))}
        </ul>
      ) : state.data ? (
        <div className="journal-empty"><h2>No articles yet</h2><Link to="/about">Meet the studio</Link></div>
      ) : null}
    </Section>
  )
}
