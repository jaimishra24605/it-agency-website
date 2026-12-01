import { ArrowLeft } from 'lucide-react'
import { useParams } from 'react-router-dom'
import BlogPostMetadata from '@/components/BlogPostMetadata'
import Button from '@/components/Button'
import PageIntro from '@/components/PageIntro'
import Section from '@/components/Section'
import { blogPosts } from '@/data/blog'
import type { BlogContentBlock } from '@/types'

function renderContentBlock(block: BlogContentBlock, index: number) {
  switch (block.type) {
    case 'heading':
      return <h2 key={index} className="text-2xl font-bold text-brand-text">{block.text}</h2>
    case 'paragraph':
      return <p key={index}>{block.text}</p>
    case 'list':
      return (
        <ul key={index} className="list-disc space-y-2 pl-6">
          {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
        </ul>
      )
  }
}

export default function BlogArticlePage() {
  const { slug } = useParams()
  const post = blogPosts.find((article) => article.slug === slug)
  const backLink = (
    <Button to="/blog" variant="outline">
      <ArrowLeft size={16} aria-hidden="true" />
      Back to blog
    </Button>
  )

  if (!post) {
    return (
      <PageIntro title="Article not found" description="This article is unavailable.">
        {backLink}
      </PageIntro>
    )
  }

  return (
    <article className="studio-page journal-article">
      <PageIntro title={post.title} description={post.excerpt}>
        <BlogPostMetadata category={post.category} publishedAt={post.publishedAt} />
        {backLink}
      </PageIntro>
      <Section as="div" spacing="compact" background="secondary" containerSize="narrow" topDivider>
        <div className="space-y-5 text-lg leading-relaxed text-brand-muted">
          {post.content.length
            ? post.content.map(renderContentBlock)
            : <p>Article content is currently unavailable.</p>}
        </div>
      </Section>
    </article>
  )
}
