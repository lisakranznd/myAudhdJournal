type PillColour = 'green' | 'blue' | 'gold' | 'grey'

interface CredItem {
  label: string
  colour: PillColour
}

interface Props {
  items: CredItem[]
}

const ICONS: Record<PillColour, string> = {
  green: '✓',
  blue: '◆',
  gold: '★',
  grey: '↻',
}

export default function CredentialStrip({ items = [] }: Props) {
  return (
    <div className="credstrip">
      {items.map((item, i) => (
        <span key={i} className={`credstrip-pill credstrip-pill--${item.colour}`}>
          <span className="credstrip-icon">{ICONS[item.colour]}</span>
          {item.label}
        </span>
      ))}
    </div>
  )
}
