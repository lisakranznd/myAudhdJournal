type EvidenceLevel = 'Strong' | 'Moderate' | 'Emerging' | 'Limited'

interface EvidenceItem { label: string; evidence: EvidenceLevel; body?: string }
interface Props { heading?: string; items: EvidenceItem[] }

const pillClass: Record<EvidenceLevel, string> = {
  Strong:   'td-pill tp-green',
  Moderate: 'td-pill tp-blue',
  Emerging: 'td-pill tp-amber',
  Limited:  'td-pill tp-red',
}

export default function EvidenceList({ heading, items }: Props) {
  if (!items?.length) return null
  return (
    <div className="elist-wrap">
      {heading && <div className="elist-heading">{heading}</div>}
      <div className="elist-rows">
        {items.map((item, i) => (
          <div key={i} className="elist-row">
            <div className="elist-left">
              <div className="elist-label">{item.label}</div>
              <span className={pillClass[item.evidence]}>{item.evidence}</span>
            </div>
            <div className="elist-divider" />
            {item.body && <div className="elist-body">{item.body}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}