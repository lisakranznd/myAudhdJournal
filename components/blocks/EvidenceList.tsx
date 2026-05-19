type EvidenceLevel = 'Strong' | 'Moderate' | 'Emerging' | 'Limited'
interface EvidenceItem { label: string; evidence: EvidenceLevel; body?: string }
interface Props { heading?: string; items: EvidenceItem[] }

const evidenceConfig: Record<EvidenceLevel, { fill: number; colour: string; pillClass: string }> = {
  Strong:   { fill: 90, colour: 'ebar-fill-green', pillClass: 'tp-green' },
  Moderate: { fill: 65, colour: 'ebar-fill-blue',  pillClass: 'tp-blue' },
  Emerging: { fill: 40, colour: 'ebar-fill-gold',  pillClass: 'td-pill pill-amber' },
  Limited:  { fill: 20, colour: 'ebar-fill-red',   pillClass: 'tp-red' },
}

export default function EvidenceList({ heading, items }: Props) {
  if (!items?.length) return null
  return (
    <div style={{ marginBottom: '2rem' }}>
      {heading && <h3 style={{ fontFamily: 'var(--f-head)', fontSize: '1.1rem', color: 'var(--navy)', marginBottom: '1.25rem' }}>{heading}</h3>}
      <div className="ebar-wrap">
        {items.map((item, i) => {
          const cfg = evidenceConfig[item.evidence] || evidenceConfig.Emerging
          return (
            <div key={i} className="ebar-row">
              <div className="ebar-title">
                <span className="ebar-label">{item.label}</span>
                <span className={`td-pill ${cfg.pillClass}`}>{item.evidence}</span>
              </div>
              <div className="ebar-track">
                <div className={`ebar-fill ${cfg.colour}`} style={{ width: `${cfg.fill}%` }} />
              </div>
              {item.body && <p style={{ fontSize: '0.88rem', color: 'var(--gy-dk)', margin: '0.3rem 0 0' }}>{item.body}</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
