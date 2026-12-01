import BlogListing from '@/components/BlogListing'
import PageIntro from '@/components/PageIntro'
import StudioArtwork from '@/components/StudioArtwork'
import { blogPosts } from '@/data/blog'

export default function BlogPage() {
  return (
    <div className="studio-page studio-journal">
      <PageIntro title="Blog" headline={<>Studio <em>journal.</em></>}
        description="Articles on web development, design, digital marketing, SEO, and automation."
        visual={<StudioArtwork shape="pages" />} />
      <BlogListing posts={blogPosts} />
    </div>
  )
}
