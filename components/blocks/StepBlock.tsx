interface Step { number: number; heading: string; body: string }
interface Props { variant?: 'v1' | 'v2' | 'v3'; steps: Step[] }

export default function StepBlock({ variant = 'v1', steps }: Props) {
  if (variant === 'v1') return (
    <div className="step-wrap">
      <ul className="sv1-list">
        {steps.map((s, i) => (
          <li key={i}>
            <div className="sv1-row">
              <span className="sv1-num">{s.number}</span>
              <div className="sv1-content">
                <div className="sv1-head">{s.heading}</div>
                <div className="sv1-body">{s.body}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )

  if (variant === 'v2') return (
    <div className="step-wrap">
      <ul className="sv2-list">
        {steps.map((s, i) => (
          <li key={i}>
            <div className="sv2-row">
              <span className="sv2-num">{s.number}</span>
              <div className="sv2-content">
                <div className="sv2-head">{s.heading}</div>
                <div className="sv2-body">{s.body}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="step-wrap">
      <ul className="sv3-list">
        {steps.map((s, i) => (
          <li key={i}>
            <div className="sv3-wrap">
              <div className="sv3-card">
                <span className="sv3-badge">{s.number}</span>
                <div className="sv3-head">{s.heading}</div>
                <div className="sv3-body">{s.body}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
