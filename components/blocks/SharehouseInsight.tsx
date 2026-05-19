interface Props { heading: string; body: string; topLabel?: string }

export default function SharehouseInsight({ heading, body, topLabel }: Props) {
  return (
    <div className="sharehouse">
      <span className="sh-top">{topLabel || 'Sharehouse Insight'}</span>
      <span className="sh-corner">🏠</span>
      <div className="sh-head">{heading}</div>
      <div className="sh-divider" />
      <p className="sh-body">{body}</p>
    </div>
  )
}
