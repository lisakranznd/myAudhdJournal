import Link from 'next/link'
import Image from 'next/image'

interface Props {
  title: string
  slug: string | { current: string }
  tier?: number
  label?: string
  overrideDescription?: string
  metaDescription?: string
  featuredImageUrl?: string
}

export default function NavigationCard({ title, slug, tier, label, overrideDescription, metaDescription, featuredImageUrl }: Props) {
  const href = typeof slug === 'string' ? `/blog/${slug}` : `/blog/${slug?.current}`
  const description = overrideDescription || metaDescription
  const tierLabel: Record<number, string> = { 1: 'Overview Pillar', 2: 'Deep Dive', 3: 'Action Guide' }
  const badgeText = label || (tier ? tierLabel[tier] : null)

  return (
    <div className="nc-wrap">
      {badgeText && <span className="nc-pill">{badgeText}</span>}
      <Link href={href} className="nc">
        <div className="nc-img">
          {featuredImageUrl
            ? <Image src={featuredImageUrl} alt={title} fill style={{ objectFit: 'cover' }} />
            : <span style={{ fontSize: '1.3rem' }}>📖</span>}
        </div>
        <div className="nc-body">
          <div className="nc-title">{title}</div>
          {description && <div className="nc-desc">{description}</div>}
        </div>
        <span className="nc-arr">→</span>
      </Link>
    </div>
  )
}