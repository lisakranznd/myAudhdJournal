import React from 'react'

type CalloutVariant =
  | 'tip' | 'teal' | 'warn' | 'warning' | 'research' | 'danger' | 'grey'
  | 'tip-dark' | 'teal-dark' | 'warn-dark' | 'warning-dark' | 'research-dark' | 'danger-dark' | 'grey-dark'

interface Props {
  variant?: CalloutVariant
  label?: string
  body?: string
  children?: React.ReactNode
}

export default function CalloutBox({ variant = 'tip', label, body, children }: Props) {
  return (
    <div className={`callout ca-${variant}${label ? ' hb' : ''}`}>
      {label && <span className="callout-badge">{label}</span>}
      <div className="callout-inner">
        {body && <p>{body}</p>}
        {children}
      </div>
    </div>
  )
}
