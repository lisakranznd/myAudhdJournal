import Image from 'next/image'
import Link from 'next/link'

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
}

interface Props {
  post: Post
}

export default function PostCard({ post }: Props) {
  const href = `/blog/${post.slug?.current}`
  const tier = post.tier ? String(post.tier) : '1'

  return (
    <Link href={href} className="postcard">
      <div className="postcard-image-wrap">
        {post.featuredImageUrl ? (
          <Image
            src={post.featuredImageUrl}
            alt={post.featuredImageAlt || post.title}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
          />
        ) : (
          <div className="postcard-fallback">8hr Sleep</div>
        )}
      </div>
      <div className="postcard-body">
        <div className="postcard-meta">
<span className={`postcard-tier postcard-tier--${post.tier}`}>
  {{ 1: 'Overview Pillar', 2: 'Deep Dive', 3: 'Action Guide' }[Number(post.tier)] || `Tier ${post.tier}`}
</span>
          {post.categoryTitle && (
            <span className="postcard-category">{post.categoryTitle}</span>
          )}
        </div>
        <h2 className="postcard-title">{post.title}</h2>
        {post.metaDescription && (
          <p className="postcard-desc">{post.metaDescription}</p>
        )}
        <span className="postcard-readmore">Read more &rarr;</span>
      </div>
    </Link>
  )
}
