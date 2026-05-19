import NavigationCard from './NavigationCard'

interface Item { icon?: string; label: string; slug: string }
interface Props { items: Item[] }

export default function TopicNavigationGrid({ items }: Props) {
  return (
    <div className="nc-list-grid">
      {items.map((item, i) => (
        <NavigationCard
          key={i}
          title={item.label}
          slug={item.slug}
        />
      ))}
    </div>
  )
}