interface Props {
  variant?: 'light' | 'dark'
  heading?: string
  body?: string
  buttonLabel: string
  buttonHref: string
}

export default function CtaBlock({ variant = 'dark', heading, body, buttonLabel, buttonHref }: Props) {
  return (
    <div className={`cta-blk cta-blk--${variant}`}>
      {variant === 'dark' && <span className="cta-blk-logo">8hr sleep</span>}
      {heading && <h3 className="cta-blk-head">{heading}</h3>}
      {body && <p className="cta-blk-body">{body}</p>}
      <a href={buttonHref} className="cta-blk-btn">{buttonLabel}</a>
    </div>
  )
}
