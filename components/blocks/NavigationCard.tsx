import Image from 'next/image'
import Link from 'next/link'

interface Props {
  title: string
  slug: { current: string } | string
  metaDescription?: string
  featuredImageUrl?: string
  tier?: number | string
  label?: string
}

export default function NavigationCard({ title, slug, metaDescription, featuredImageUrl, tier, label }: Props) {
  const href = `/blog/${typeof slug === 'string' ? slug : slug?.current}`
  const tierLabel = label || (tier ? `Tier ${tier}` : 'Article')

  return (
    <Link href={href} className="navcard">
      <span className="navcard-tier-badge">{tierLabel}</span>
      <div className="navcard-image-wrap">
        {featuredImageUrl ? (
          <Image src={featuredImageUrl} alt={title} fill style={{ objectFit: 'cover' }} />
        ) : (
          <div className="navcard-fallback">8hr Sleep</div>
        )}
      </div>
      <div className="navcard-content">
        <h3 className="navcard-title">{title}</h3>
        {metaDescription && <p className="navcard-desc">{metaDescription}</p>}
        <span className="navcard-cta">Read article</span>
      </div>
      <span className="navcard-arrow">→</span>
    </Link>
  )
}
