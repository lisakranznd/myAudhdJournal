interface Props { heading?: string; pros: string[]; cons: string[]; verdict?: string }

export default function ProConSplit({ heading, pros, cons, verdict }: Props) {
  return (
    <div className="procon">
      {heading && (
        <div style={{ padding: '1rem 1.5rem', background: 'var(--navy)', color: 'var(--gold)', fontFamily: 'var(--f-head)', fontSize: '1.1rem', borderRadius: 'var(--r-lg) var(--r-lg) 0 0' }}>
          {heading}
        </div>
      )}
      <div className="procon-grid">
        <div className="procon-pro">
          <div className="procon-head">Advantages</div>
          <ul className="procon-list">{pros.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
        <div className="procon-divider" />
        <div className="procon-con">
          <div className="procon-head">Drawbacks</div>
          <ul className="procon-list">{cons.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>
      </div>
      {verdict && (
        <div style={{ padding: '1rem 1.5rem', background: 'var(--glt)', borderTop: '0.125rem solid var(--gold)', fontSize: '0.9rem', color: 'var(--navy)', borderRadius: '0 0 var(--r-lg) var(--r-lg)' }}>
          <strong>Verdict:</strong> {verdict}
        </div>
      )}
    </div>
  )
}
