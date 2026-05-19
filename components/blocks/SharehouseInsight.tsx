interface Props {
  heading: string
  body: string
  topLabel?: string
}

export default function SharehouseInsight({ heading, body, topLabel }: Props) {
  return (
    <div className="sharehouse">
      <span className="sharehouse-top-badge">{topLabel || 'Sharehouse Insight'}</span>
      <span className="sharehouse-right-badge">👥</span>
      <h4 className="sharehouse-heading">{heading}</h4>
      <div className="sharehouse-divider" />
      <p className="sharehouse-body">{body}</p>
    </div>
  )
}
