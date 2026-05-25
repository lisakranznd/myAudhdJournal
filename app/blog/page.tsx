import { notFound } from 'next/navigation'
import Image from 'next/image'
import type { Metadata } from 'next'
import { client, isSanityConfigured } from '@/lib/sanity.client'
import { POST_BY_SLUG_QUERY, ALL_SLUGS_QUERY } from '@/lib/queries'
import PortableTextRenderer from '@/components/blocks/PortableTextRenderer'
import AuthorCard from '@/components/blocks/AuthorCard'
import PostBreadcrumb from '@/components/blocks/PostBreadcrumb'
import PostContextTree from '@/components/blocks/PostContextTree'
import { gravatarUrl, AUTHOR } from '@/lib/author'

export const revalidate = 60
export const dynamicParams = true

interface SlugPost {
  title: string
  slug: { current: string }
  metaDescription?: string
  featuredImageUrl?: string
}

interface ClinicalReference {
  url: string
  title: string
  summary?: string
}

interface Post {
  _id: string
  title: string
  slug: { current: string }
  publishedAt?: string
  tier?: number | string
  metaTitle?: string
  metaDescription?: string
  summary?: string
  clinicalReferences?: ClinicalReference[]
  featuredImageUrl?: string
  featuredImageAlt?: string
  categoryTitle?: string
  authorName?: string
  authorCredentials?: string
  body?: unknown[]
  parentPost?: SlugPost
  relatedPosts?: SlugPost[]
  childPosts?: {
    title: string
    slug: { current: string }
    metaDescription?: string
    featuredImageUrl?: string
  }[]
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

export async function generateStaticParams() {
  if (!isSanityConfigured) return []
  try {
    const slugs: { slug: string }[] = await client.fetch(ALL_SLUGS_QUERY)
    return slugs
      .filter((s) => s.slug && typeof s.slug === 'string')
      .map((s) => ({ slug: s.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  if (!isSanityConfigured) return {}
  try {
    const post: Post = await client.fetch(POST_BY_SLUG_QUERY, { slug: params.slug })
    if (!post) return {}
    return {
      title: post.metaTitle || post.title,
      description: post.metaDescription,
    }
  } catch {
    return {}
  }
}

function formatDate(dateStr?: string) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  if (!isSanityConfigured) notFound()

  let post: Post | null = null
  try {
    post = await client.fetch(POST_BY_SLUG_QUERY, { slug: params.slug })
  } catch {
    post = null
  }

  if (!post) notFound()

  const tier = post.tier ? String(post.tier) : '1'
  const tierLabels: Record<string, string> = {
    '1': 'Overview Pillar',
    '2': 'Deep Dive',
    '3': 'Action Guide',
  }
  const tierLabel = tierLabels[tier] || `Tier ${tier}`

  return (
    <article className="post-layout">

      {/* ── Breadcrumb — top of post ── */}
      <PostBreadcrumb
        currentTitle={post.title}
        currentTier={post.tier}
        ctxT1={post.ctxT1}
        ctxClusterPosts={post.ctxClusterPosts}
      />

      {/* ── Tier badge + title ── */}
      <span className={`post-tier-badge post-tier-badge--${tier}`}>
        {tierLabel}
      </span>

      <h1 className="post-title">{post.title}</h1>

      {/* ── Featured image ── */}
      <div className="post-featured-image">
        {post.featuredImageUrl ? (
          <Image
            src={post.featuredImageUrl}
            alt={post.featuredImageAlt || post.title}
            fill
            style={{ objectFit: 'cover' }}
            priority
            sizes="(max-width: 780px) 100vw, 780px"
          />
        ) : (
          <div className="post-featured-fallback">8hr Sleep</div>
        )}
      </div>

      {/* ── Meta row ── */}
      <div className="post-meta-row">
        <img
          src={gravatarUrl}
          alt={AUTHOR.name}
          width={28}
          height={28}
          style={{ borderRadius: '50%' }}
        />
        <span className="post-meta-author">Lisa Kranz</span>
        <span className="post-meta-sep">|</span>
        {post.categoryTitle && (
          <>
            <span className="post-meta-category">{post.categoryTitle}</span>
            <span className="post-meta-sep">|</span>
          </>
        )}
        {post.publishedAt && (
          <span className="post-meta-date">{formatDate(post.publishedAt)}</span>
        )}
      </div>

      {/* ── Summary ── */}
      {post.summary && (
        <div className="post-summary">
          <p>{post.summary}</p>
        </div>
      )}

      {/* ── Body ── */}
      {post.body && post.body.length > 0 && (
        <PortableTextRenderer value={post.body} />
      )}

      {/* ── Author card ── */}
      <AuthorCard />

      {/* ── Clinical references ── */}
      {post.clinicalReferences && post.clinicalReferences.length > 0 && (
        <section className="post-clinical-references">
          <h2 className="post-section-heading">Clinical References</h2>
          <ol className="clinical-ref-list">
            {post.clinicalReferences.map((ref, i) => (
              <li key={i} className="clinical-ref-item">
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clinical-ref-link"
                >
                  {ref.title}
                </a>
                {ref.summary && (
                  <span className="clinical-ref-summary">{ref.summary}</span>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* ── Context tree — bottom of post ── */}
      <PostContextTree
        currentTitle={post.title}
        currentSlug={post.slug.current}
        currentTier={post.tier}
        ctxT1={post.ctxT1}
        ctxClusterPosts={post.ctxClusterPosts}
        ctxT2Branches={post.ctxT2Branches}
      />

    </article>
  )
}