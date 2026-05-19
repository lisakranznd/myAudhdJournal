import Link from 'next/link'

interface Item { icon?: string; label: string; slug: string }
interface Props { items: Item[] }

export default function TopicNavigationGrid({ items }: Props) {
  return (
    <div className="tg-wrap">
      <div className="tg-grid">
        {items.map((item, i) => (
          <div key={i} className="tg-cell">
            {item.icon && <span className="tg-icon">{item.icon}</span>}
            <Link href={`/blog/${item.slug}`} className="tg-card">
              <div className="tg-label">{item.label}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
