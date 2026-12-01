import BlogArticleCard from '@/components/BlogArticleCard'
import Section from '@/components/Section'
import { Link } from 'react-router-dom'
import type { BlogPost } from '@/types'

export default function BlogListing({ posts }: { posts: readonly BlogPost[] }) {
  return (
    <Section spacing="compact" aria-label="Blog articles">
      {posts.length ? (
        <ul className="journal-list">
          {posts.map((post) => (
            <li key={post.id}>
              <BlogArticleCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="journal-empty"><h2>No articles yet</h2><Link to="/about">Meet the studio</Link></div>
      )}
    </Section>
  )
}
