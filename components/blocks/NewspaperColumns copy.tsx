interface Col { heading?: string; body?: string }
interface Props { columnCount?: number; headerLabel?: string; heading?: string; columns: Col[] }

export default function NewspaperColumns({ columnCount = 2, headerLabel, heading, columns }: Props) {
  return (
    <div className="newspaper">
      {(heading || headerLabel) && (
        <div style={{ marginBottom: '1rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--gy-md)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {heading || headerLabel}
        </div>
      )}
      <div className={`np-grid np-${columnCount}col`}>
        {columns.map((col, i) => (
          <div key={i} className="np-col">
            {col.heading && <div className="np-head">{col.heading}</div>}
            {col.body && <div className="np-body">{col.body}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
