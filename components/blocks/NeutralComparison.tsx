interface Col { heading: string; items: string[] }
interface Props {
  variant?: 'grey-blue' | 'gold-blue' | 'teal-grey' | 'autism-adhd'
  left: Col
  right: Col
}

const leftClass: Record<string, string> = {
  'grey-blue':   'cmp-grey',
  'gold-blue':   'cmp-gold',
  'teal-grey':   'cmp-teal',
  'autism-adhd': 'cmp-autism',
}

const rightClass: Record<string, string> = {
  'grey-blue':   'cmp-blue',
  'gold-blue':   'cmp-blue',
  'teal-grey':   'cmp-grey',
  'autism-adhd': 'cmp-adhd',
}

export default function NeutralComparison({ variant = 'grey-blue', left, right }: Props) {
  if (!left || !right) return null
  return (
    <div className="compare">
      <div className="compare-grid">
        <div className={`cmp-col ${leftClass[variant]}`}>
          <div className="cmp-head">{left.heading}</div>
          <ul className="cmp-list">
            {(left.items ?? []).map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className={`cmp-col ${rightClass[variant]}`}>
          <div className="cmp-head">{right.heading}</div>
          <ul className="cmp-list">
            {(right.items ?? []).map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}