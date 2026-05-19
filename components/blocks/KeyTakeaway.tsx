type Variant = 'gold' | 'blue' | 'dark'
interface Props { variant?: Variant; icon?: string; title?: string; items: string[]; numbered?: boolean }
export default function KeyTakeaway({ variant = 'gold', icon = '★', title, items, numbered = false }: Props) {
  if (!items?.length) return null
  return (
    <div className={`takeaway tk-${variant}`}>
      <div className="takeaway-head">
        <span className="takeaway-icon">{icon}</span>
        {title && <span className="takeaway-title">{title}</span>}
      </div>
      <div className="takeaway-rule" />
      <ul className="takeaway-list">
        {items.map((item, i) => (
          <li key={i}>
            <span className="takeaway-num">{numbered ? i + 1 : '✓'}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
