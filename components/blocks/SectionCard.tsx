import React from 'react'
interface Props { heading?: string; subheading?: string; children?: React.ReactNode; body?: string }
export default function SectionCard({ heading, subheading, body, children }: Props) {
  return (
    <div className="section-card">
      {heading && <h2 className="sc-h1">{heading}</h2>}
      {subheading && <h3 className="sc-h2">{subheading}</h3>}
      {body && <p>{body}</p>}
      {children}
    </div>
  )
}
