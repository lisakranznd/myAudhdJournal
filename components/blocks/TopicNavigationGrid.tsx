import Link from 'next/link'

interface TopicItem {
  icon: string
  label: string
  slug: string
}

interface Props {
  items: TopicItem[]
}

export default function TopicNavigationGrid({ items = [] }: Props) {
  return (
    <div className="topicnav">
      <div className="topicnav-grid">
        {items.map((item, i) => (
          <Link key={i} href={`/blog/${item.slug}`} className="topicnav-card">
            <span className="topicnav-icon">{item.icon}</span>
            <span className="topicnav-label">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
