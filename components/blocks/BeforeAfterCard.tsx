interface Side { label?: string; items: string[] }
interface Props { title?: string; subtitle?: string; before: Side; after: Side; footer?: string }
export default function BeforeAfterCard({ title, subtitle, before, after, footer }: Props) {
  return (
    <div className="bfaf">
      {title && (
        <div className="bfaf-head">
          <div>
            <div className="bfaf-head-title">{title}</div>
            {subtitle && <div className="bfaf-head-sub">{subtitle}</div>}
          </div>
          <span className="bfaf-head-icon">⟳</span>
        </div>
      )}
      <div className="bfaf-cols">
        <div className="bfaf-before">
          <div className="bfaf-state-label">{before.label || 'Before'}</div>
          <ul className="bfaf-list bfaf-list-before">
            {before.items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
        <div className="bfaf-arrow"><span className="bfaf-arrow-icon">→</span></div>
        <div className="bfaf-after">
          <div className="bfaf-state-label">{after.label || 'After'}</div>
          <ul className="bfaf-list bfaf-list-after">
            {after.items.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      </div>
      {footer && <div className="bfaf-h">{footer}</div>}
    </div>
  )
}
