import { client, isSanityConfigured } from '@/lib/sanity.client'
import { ALL_POSTS_QUERY } from '@/lib/queries'
import PostCard from '@/components/ui/PostCard'
import PostContextTree from '@/components/blocks/PostContextTree'

export const revalidate = 60

interface Post {
  _id: string
  title: string
  slug: { current: string }
  publishedAt?: string
  tier?: number | string
  metaDescription?: string
  featuredImageUrl?: string
  featuredImageAlt?: string
  categoryTitle?: string
  authorName?: string
  topicCluster?: string
ctxT1?: { title: string; slug: { current: string } }
ctxClusterPosts?: { title: string; slug: { current: string }; tier?: number | string }[]
ctxT2Branches?: {
  title: string
  slug: { current: string }
  tier?: number | string
  firstChild?: { title: string; slug: { current: string } }
}[]
}

export default async function HomePage() {
  let posts: Post[] = []

  if (isSanityConfigured) {
    try {
      posts = await client.fetch(ALL_POSTS_QUERY)
    } catch {
      posts = []
    }
  }

  return (
    <>
      <section className="home-hero">
        <span className="home-hero-eyebrow">AuDHD Sleep Science</span>
        <PostContextTree
  currentTitle={post.title}
  currentSlug={post.slug.current}
  currentTier={post.tier}
  ctxT1={post.ctxT1}
  ctxClusterPosts={post.ctxClusterPosts}
  ctxT2Branches={post.ctxT2Branches}
/>
        <h1>Sleep that actually works for your neurodivergent brain</h1>
        <p className="home-hero-sub">
          Science-backed strategies for autistic and ADHD adults — written by researchers who understand
          how your nervous system actually works.
        </p>
      </section>

      <section className="home-grid-section">
        <h2 className="home-section-title">Latest Articles</h2>
        {posts.length > 0 ? (
          <div className="home-grid">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="home-empty">
            <p>No posts yet. Add content in Sanity Studio to get started.</p>
          </div>
        )}
      </section>
    </>
  )
}
