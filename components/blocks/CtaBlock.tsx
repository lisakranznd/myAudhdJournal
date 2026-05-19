interface Props {
  variant: 'light' | 'dark'
  heading?: string
  body?: string
  buttonLabel: string
  buttonHref: string
}

export default function CtaBlock({ variant = 'dark', heading, body, buttonLabel, buttonHref }: Props) {
  return (
    <div className={`cta cta--${variant}`}>
      {heading && <h2 className="cta-heading">{heading}</h2>}
      {body && <p className="cta-body">{body}</p>}
      <a href={buttonHref} className="cta-btn">{buttonLabel}</a>
    </div>
  )
}
