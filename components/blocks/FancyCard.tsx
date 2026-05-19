import React from 'react'
type Variant = 'gold' | 'dark' | 'blue' | 'teal' | 'audhd' | 'white'
interface Props {
  variant?: Variant; eyebrow?: string; heading?: string; subheading?: string
  body?: string; metric?: string; metricLabel?: string; icon?: string; children?: React.ReactNode
}
export default function FancyCard({ variant = 'white', eyebrow, heading, subheading, body, metric, metricLabel, icon, children }: Props) {
  return (
    <div className={`fc fc-${variant}`}>
      {icon && <div className="fc-icon-lg">{icon}</div>}
      {eyebrow && <div className="fc-caps">{eyebrow}</div>}
      {metric && (
        <>
          <div className="fc-metric">{metric}</div>
          {metricLabel && <div className="fc-metric-label">{metricLabel}</div>}
        </>
      )}
      {heading && <h3 className="fc-h1">{heading}</h3>}
      {subheading && <div className="fc-h2">{subheading}</div>}
      {body && <p className="fc-p">{body}</p>}
      {children}
    </div>
  )
}
