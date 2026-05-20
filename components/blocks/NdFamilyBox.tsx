interface Props {
  variant: 'autism' | 'adhd' | 'audhd'
  heading: string
  body: string
  topLabel?: string
  sideLabel?: string
}

const defaults = {
  autism: { topLabel: 'Autism', sideLabel: 'ASD' },
  adhd:   { topLabel: 'ADHD',   sideLabel: 'ADHD' },
  audhd:  { topLabel: 'AuDHD',  sideLabel: 'AuDHD' },
}

export default function NdFamilyBox({ variant, heading, body, topLabel, sideLabel }: Props) {
  const d = defaults[variant]
  return (
    <div className="nd-outer">
      <span className="nd-top">{topLabel || d.topLabel}</span>
      <span className="nd-side">{sideLabel || d.sideLabel}</span>
      <div className={`nd-${variant}-card`}>
        <h3 className="nd-head">{heading}</h3>
        <p className="nd-body">{body}</p>
      </div>
    </div>
  )
}