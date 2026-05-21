import Link from 'next/link'
import Image from 'next/image'

interface LinkedPost {
  title: string
  tier?: number | string
  metaDescription?: string
}

interface Props {
  title?: string
  slug: string | { current: string }
  tier?: number
  label?: string
  overrideDescription?: string
  metaDescription?: string
  featuredImageUrl?: string
  linkedPost?: LinkedPost
}

export default function NavigationCard({
  title,
  slug,
  tier,
  label,
  overrideDescription,
  metaDescription,
  featuredImageUrl,
  linkedPost,
}: Props) {
  const href =
    typeof slug === 'string' ? `/blog/${slug}` : `/blog/${slug?.current}`
  const description =
    overrideDescription || linkedPost?.metaDescription || metaDescription
  const tierLabel: Record<number, string> = {
    1: 'Overview Pillar',
    2: 'Deep Dive',
    3: 'Action Guide',
  }
  const displayTitle = linkedPost?.title || title || 'Coming Soon'
  const resolvedTier = linkedPost?.tier ? Number(linkedPost.tier) : tier
  const badgeText = linkedPost
    ? resolvedTier
      ? tierLabel[resolvedTier]
      : null
    : label && label !== 'Tier 3 — Build This Article'
    ? label
    : null

  const isPlaceholder =
    !linkedPost && (!title || label === 'Tier 3 — Build This Article')

  if (isPlaceholder) {
    return (
      <div className="nc-wrap nc-wrap--placeholder">
        <div className="nc nc--placeholder">
          <div className="nc-img">
            <span style={{ fontSize: '1.3rem' }}>🔜</span>
          </div>
          <div className="nc-body">
            <div className="nc-title" style={{ opacity: 0.5 }}>
              Coming Soon
            </div>
            {description && (
              <div className="nc-desc">{description}</div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="nc-wrap">
      {badgeText && <span className="nc-pill">{badgeText}</span>}
      <Link href={href} className="nc">
        <div className="nc-img">
          {featuredImageUrl ? (
            <Image
              src={featuredImageUrl}
              alt={displayTitle}
              fill
              style={{ objectFit: 'cover' }}
            />
          ) : (
           : <Image src="/icon.png" alt="8hrSleep" fill style={{ objectFit: 'contain', padding: '0.5rem' }} />
          )}
        </div>
        <div className="nc-body">
          <div className="nc-title">{displayTitle}</div>
          {description && <div className="nc-desc">{description}</div>}
        </div>
        <span className="nc-arr">→</span>
      </Link>
    </div>
  )
}