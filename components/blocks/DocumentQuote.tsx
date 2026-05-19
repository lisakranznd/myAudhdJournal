interface Props {
  quote: string
  attribution?: string
  role?: string
  citationSummary?: string
}

export default function DocumentQuote({ quote, attribution, role, citationSummary }: Props) {
  const initial = attribution ? attribution.charAt(0).toUpperCase() : '?'

  return (
    <blockquote className="docquote">
      <p className="docquote-text">&ldquo;{quote}&rdquo;</p>
      {attribution && (
        <div className="docquote-attr">
          <div className="docquote-avatar">{initial}</div>
          <div>
            <p className="docquote-name">{attribution}</p>
            {role && <p className="docquote-role">{role}</p>}
          </div>
        </div>
      )}
      {citationSummary && (
        <p className="docquote-citation">{citationSummary}</p>
      )}
    </blockquote>
  )
}
