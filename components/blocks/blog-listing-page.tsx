import { client, isSanityConfigured } from '@/lib/sanity.client'
import { ALL_POSTS_QUERY, SITE_TREE_QUERY } from '@/lib/queries'
import PostCard from '@/components/ui/PostCard'
import SiteTreeMap from '@/components/blocks/SiteTreeMap'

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
}

interface TreePost {
  _id: string
  title: string
  slug: { current: string }
  tier?: number | string
  topicCluster?: string
  metaDescription?: string
}

export default async function BlogPage() {
  let posts: Post[] = []
  let treePosts: TreePost[] = []

  if (isSanityConfigured) {
    try {
      [posts, treePosts] = await Promise.all([
        client.fetch(ALL_POSTS_QUERY),
        client.fetch(SITE_TREE_QUERY),
      ])
    } catch {
      posts = []
      treePosts = []
    }
  }

  return (
    <>
      <section className="home-hero">
        <span className="home-hero-eyebrow">AuDHD Sleep Science</span>
        <h1>Sleep that actually works for your neurodivergent brain</h1>
        <p className="home-hero-sub">
          Science-backed strategies for autistic and ADHD adults — written by someone who understands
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

      <section className="home-grid-section">
        <SiteTreeMap posts={treePosts} />
      </section>
    </>
  )
}
