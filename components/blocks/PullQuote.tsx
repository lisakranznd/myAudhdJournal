type PullQuoteVariant = 'gold' | 'green' | 'blue' | 'danger'

interface Props {
  variant?: PullQuoteVariant
  quote: string
  attribution?: string
}

export default function PullQuote({ variant = 'gold', quote, attribution }: Props) {
  return (
    <blockquote className={`pullquote pullquote--${variant}`}>
      <p className="pullquote-text">{quote}</p>
      {attribution && <cite className="pullquote-attribution">— {attribution}</cite>}
    </blockquote>
  )
}