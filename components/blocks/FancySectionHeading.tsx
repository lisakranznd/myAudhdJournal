import { PortableText } from '@portabletext/react'
import { portableTextComponents } from './portableTextConfig'

interface Props {
  variant?: 'gold' | 'dark' | 'blue' | 'teal' | 'audhd'
  eyebrow?: string
  heading: string
  subheading?: string
  content?: any[]
  rightValue?: string
  rightLabel?: string
  rightSub?: string
}

export default function FancySectionHeading({
  variant = 'gold', eyebrow, heading, subheading,
  content, rightValue, rightLabel, rightSub
}: Props) {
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
      {content && content.length > 0 && (
        <div className="fshc-body">
          <div className={`fshc-body-rule fshc-body-rule-${variant}`} />
          <PortableText value={content} components={portableTextComponents} />
        </div>
      )}
    </div>
  )
}