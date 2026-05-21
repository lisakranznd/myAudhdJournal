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
  const href = typeof slug === 'string' ? `/blog/${slug}` : `/blog/${slug?.current}`
  const description = overrideDescription || linkedPost?.metaDescription || metaDescription
  const tierLabel: Record<number, string> = { 1: 'Overview Pillar', 2: 'Deep Dive', 3: 'Action Guide' }

  // Use live title from Sanity if the post exists, fall back to stored title
  const displayTitle = linkedPost?.title || title || 'Coming Soon'

  // Resolve badge text — hide placeholder label if post now exists
  const resolvedTier = linkedPost?.tier ? Number(linkedPost.tier) : tier
  const badgeText = linkedPost
    ? (resolvedTier ? tierLabel[resolvedTier] : null)
    : (label && label !== 'Tier 3 — Build This Article' ? label : null)

  // Placeholder — linked post not yet published
  if (!linkedPost && (!title || label === 'Tier 3 — Build This Article')) {
    return