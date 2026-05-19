type Variant = 'gold' | 'green' | 'blue' | 'danger'
interface Props { variant?: Variant; quote: string; attribution?: string }

export default function PullQuote({ variant = 'gold', quote, attribution }: Props) {
  return (
    <blockquote className={`pq pq-${variant}`}>
      <p className="pq-text">{quote}</p>
      {attribution && <cite className="pq-attr">— {attribution}</cite>}
    </blockquote>
  )
}
