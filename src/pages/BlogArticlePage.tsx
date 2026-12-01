import { ArrowLeft } from 'lucide-react'
import { useParams } from 'react-router-dom'
import BlogPostMetadata from '@/components/BlogPostMetadata'
import BlogRichContent from '@/components/BlogRichContent'
import Button from '@/components/Button'
import CmsStatus from '@/components/CmsStatus'
import PageIntro from '@/components/PageIntro'
import Section from '@/components/Section'
import { usePost } from '@/hooks/useCms'

export default function BlogArticlePage() {
  const { slug = '' } = useParams()
  const article = usePost(slug)
  const post = article.data
  const backLink = (
    <Button to="/blog" variant="outline">
      <ArrowLeft size={16} aria-hidden="true" />
      Back to blog
    </Button>
  )

  if (!post) {
    return (
      <div className="min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)]">
        <PageIntro title={post === null ? 'Article not found' : 'Blog article'} description={post === null ? 'This article is unavailable.' : ''}>
          {post === undefined && <CmsStatus state={article} label="the article" className="min-h-24" />}
          {backLink}
        </PageIntro>
      </div>
    )
  }

  return (
    <article className="studio-page journal-article min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)]">
      <PageIntro title={post.title} description={post.excerpt}>
        <BlogPostMetadata category={post.category} publishedAt={post.publishedAt} />
        {backLink}
      </PageIntro>
      <Section as="div" spacing="compact" background="secondary" containerSize="narrow" topDivider>
        {article.status === 'error' && <CmsStatus state={article} label="the article" className="mb-5" />}
        <div className="space-y-5 text-lg leading-relaxed text-brand-muted">
          <BlogRichContent blocks={post.content} />
        </div>
      </Section>
    </article>
  )
}
