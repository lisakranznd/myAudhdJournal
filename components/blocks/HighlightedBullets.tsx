type Colour = 'gold' | 'blue' | 'green' | 'teal' | 'dk'
type Style = 'pill' | 'dot'
interface BulletItem { text: string; label?: string }
interface Props { items: BulletItem[]; bulletStyle?: Style; colour?: Colour; heading?: string }
const pillClass: Record<Colour, string> = { gold: 'hb-gold', blue: 'hb-blue', green: 'hb-green', teal: 'hb-teal', dk: 'hb-dk' }
const dotClass: Record<Colour, string> = { gold: 'hbd-gold', blue: 'hbd-blue', green: 'hbd-green', teal: 'hbd-teal', dk: 'hbd-gold' }

export default function HighlightedBullets({ items, bulletStyle = 'pill', colour = 'gold', heading }: Props) {
  if (!items?.length) return null
  return (
    <div style={{ marginBottom: '2rem' }}>
      {heading && <h3 style={{ fontFamily: 'var(--f-head)', fontSize: '1.05rem', color: 'var(--navy)', marginBottom: '0.75rem' }}>{heading}</h3>}
      <ul className="hlist">
        {items.map((item, i) => (
          <li key={i}>
            {bulletStyle === 'pill' ? (
              <div className="hbullet">
                <span className={pillClass[colour]}>{item.label || i + 1}</span>
                <span>{item.text}</span>
              </div>
            ) : (
              <div className="hbullet-dot">
                <span className={dotClass[colour]} />
                <span>{item.text}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
