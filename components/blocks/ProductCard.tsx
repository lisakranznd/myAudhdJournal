interface Props {
  name: string; tier?: string; badgeLabel?: string; whyLabel?: string; why?: string
  specs?: string[]; priceLevel?: number; caveat?: string
  ctaLabel?: string; ctaHref?: string
}
export default function ProductCard({ name, tier, badgeLabel, whyLabel, why, specs, priceLevel = 3, caveat, ctaLabel = 'View Product', ctaHref = '#' }: Props) {
  return (
    <div className="prod-card">
      {badgeLabel && <div className="prod-only-badge">{badgeLabel}</div>}
      <div className="prod-body">
        {tier && <div className="prod-tier">{tier}</div>}
        <div className="prod-name">{name}</div>
        {why && (
          <div className="prod-why">
            {whyLabel && <div className="prod-why-label">{whyLabel || 'Why this works'}</div>}
            <p style={{ fontSize: '0.9rem', color: 'var(--gy-dk)', margin: 0 }}>{why}</p>
          </div>
        )}
        {specs && specs.length > 0 && (
          <div className="prod-specs">
            {specs.map((s, i) => <span key={i} className="pill pill-blue">{s}</span>)}
          </div>
        )}
        <div className="prod-price">
          <span className="prod-price-label">Price</span>
          <div className="prod-price-dots">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < priceLevel ? 'prod-price-dot' : 'prod-price-dot prod-price-dot-empty'} />
            ))}
          </div>
        </div>
        {caveat && <p className="prod-caveat">{caveat}</p>}
        <a href={ctaHref} className="prod-cta" target="_blank" rel="noopener noreferrer">{ctaLabel} →</a>
      </div>
    </div>
  )
}
