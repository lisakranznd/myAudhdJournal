type Variant = 'gold' | 'dark' | 'blue' | 'teal' | 'audhd'
interface Props {
  variant?: Variant; eyebrow?: string; heading: string; subheading?: string
  body?: string; rightValue?: string; rightLabel?: string; rightSub?: string
}
export default function FancySectionHeading({ variant = 'gold', eyebrow, heading, subheading, body, rightValue, rightLabel, rightSub }: Props) {
  return (
    <div className="fshc-wrap">
      <div className={`fshc-head fshc-head-${variant}`}>
        <div className="fshc-head-left">
          {eyebrow && <div className="fshc-eyebrow">{eyebrow}</div>}
          <div className="fshc-heading">{heading}</div>
          {subheading && <div className="fshc-sub">{subheading}</div>}
        </div>
        {rightValue && (
          <div className="fshc-right">
            <div className="fshc-right-value">{rightValue}</div>
            {rightLabel && <div className="fshc-right-label">{rightLabel}</div>}
            {rightSub && <div className="fshc-right-sub">{rightSub}</div>}
          </div>
        )}
      </div>
      {body && (
        <div className="fshc-body">
          <div className={`fshc-body-rule fshc-body-rule-${variant}`}>
            <p style={{ fontSize: '0.9rem', color: 'var(--gy-dk)', lineHeight: '1.65', margin: 0 }}>{body}</p>
             <p>{value.body}</p>
          </div>
        </div>
      )}
    </div>
  )
}
