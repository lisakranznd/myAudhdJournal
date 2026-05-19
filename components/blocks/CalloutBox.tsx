import React from 'react'

type CalloutVariant =
  | 'tip' | 'warning' | 'research' | 'danger' | 'grey' | 'teal'
  | 'tip-dark' | 'warning-dark' | 'research-dark' | 'danger-dark' | 'grey-dark' | 'teal-dark'

interface Props {
  variant?: CalloutVariant
  label?: string
  body?: string
  children?: React.ReactNode
}

export default function CalloutBox({ variant = 'tip', label, body, children }: Props) {
  return (
    <div className={`callout callout--${variant}${label ? ' callout--has-badge' : ''}`}>
      {label && <span className="callout-badge">{label}</span>}
      <div className="callout-inner">
        {body && <p className="callout-body">{body}</p>}
        {children}
      </div>
    </div>
  )
}