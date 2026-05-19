interface Props {
  eyebrow?: string; title: string; meta?: string; quality?: number
  finding: string; detail?: string; footer?: string
}
export default function StudyCard({ eyebrow, title, meta, quality = 3, finding, detail, footer }: Props) {
  return (
    <div className="study-card">
      <div className="study-header">
        <div className="study-header-left">
          {eyebrow && <div className="study-eyebrow">{eyebrow}</div>}
          <div className="study-title">{title}</div>
          {meta && <div className="study-meta">{meta}</div>}
        </div>
        <div className="study-quality">
          <div className="study-stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} style={{ opacity: i < quality ? 1 : 0.25 }}>★</span>
            ))}
          </div>
          <div className="study-quality-label">Evidence quality</div>
        </div>
      </div>
      <div className="study-body">
        <p className="study-finding">{finding}</p>
        {detail && <p className="study-detail">{detail}</p>}
      </div>
      {footer && (
        <div className="study-footer">
          <span style={{ fontSize: '0.82rem', color: 'var(--gy-md)' }}>{footer}</span>
        </div>
      )}
    </div>
  )
}
