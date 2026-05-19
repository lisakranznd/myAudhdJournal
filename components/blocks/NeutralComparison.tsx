type CompareVariant = 'grey-blue' | 'gold-blue' | 'teal-grey'

interface ColData {
  heading: string
  items: string[]
}

interface Props {
  variant: CompareVariant
  left: ColData
  right: ColData
}

export default function ComparisonBlock({ variant = 'grey-blue', left, right }: Props) {
  return (
    <div className={`compare compare--${variant}`}>
      <div className="compare-col">
        <h4 className="compare-col-heading">{left?.heading}</h4>
        <ul className="compare-list">
          {left?.items?.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
      <div className="compare-col">
        <h4 className="compare-col-heading">{right?.heading}</h4>
        <ul className="compare-list">
          {right?.items?.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
    </div>
  )
}
