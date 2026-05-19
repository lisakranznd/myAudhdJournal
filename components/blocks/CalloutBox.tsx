import React from 'react'

type CalloutVariant =
  | 'tip' | 'teal' | 'warn' | 'warning' | 'research' | 'danger' | 'grey'
  | 'tip-dark' | 'teal-dark' | 'warn-dark' | 'warning-dark' | 'research-dark' | 'danger-dark' | 'grey-dark' | 'nd'

interface Props {
  variant?: CalloutVariant
  label?: string
  body?: string
  children?: React.ReactNode
}

export default function CalloutBox({ variant = 'tip', label, body, children }: Props) {
  return (
    <div className={`callout ca-${variant}${label ? ' hb' : ''}`}>
      <div className="callout-inner">
        {label && <span className="callout-badge">{label}</span>}
        {body && <p>{body}</p>}
        {children}
      </div>
    </div>
  )
}