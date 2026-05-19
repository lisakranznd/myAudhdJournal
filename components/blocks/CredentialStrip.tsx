interface Pill { label: string; colour: 'green' | 'blue' | 'gold' | 'grey' }
interface Props { items: Pill[] }

const colourMap: Record<string, string> = { green: 'gr', blue: 'bl', gold: 'go', grey: 'gy' }
const icons: Record<string, string> = { green: '✓', blue: '◆', gold: '★', grey: '↺' }

export default function CredentialStrip({ items }: Props) {
  if (!items?.length) return null
  return (
    <div className="cred-strip">
      {items.map((item, i) => (
        <span key={i} className={`cb cb-${colourMap[item.colour] || 'gy'}`}>
          <span>{icons[item.colour] || '•'}</span>
          {item.label}
        </span>
      ))}
    </div>
  )
}
