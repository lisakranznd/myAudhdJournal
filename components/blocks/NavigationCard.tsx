import Link from 'next/link'
import Image from 'next/image'

interface Props {
  title: string
  slug: { current: string }
  metaDescription?: string
  featuredImageUrl?: string
  label?: string
}

export default function NavigationCard({ title, slug, metaDescription, featuredImageUrl, label }: Props) {
  return (
    <Link href={`/blog/${slug.current}`} className="nav-card">
      {featuredImageUrl && (
        <div className="nav-card-img">
          <Image src={featuredImageUrl} alt={title} fill style={{ objectFit: 'cover' }} sizes="160px" />
        </div>
      )}
      <div className="nav-card-body">
        {label && <span className="nav-card-label">{label}</span>}
        <div className="nav-card-title">{title}</div>
        {metaDescription && <p className="nav-card-desc">{metaDescription}</p>}
      </div>
    </Link>
  )
}
