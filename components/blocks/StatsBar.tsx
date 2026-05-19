interface Stat { value: string; label: string; source?: string }
interface Props { heading?: string; stats: Stat[] }

export default function StatsBar({ heading, stats }: Props) {
  if (!stats?.length) return null
  return (
    <div className="statsbar">
      {heading && <div className="statsbar-heading">{heading}</div>}
      <div className="statsbar-grid">
        {stats.map((s, i) => (
          <div key={i} className="statsbar-item">
            <span className="statsbar-value">{s.value}</span>
            <span className="statsbar-label">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
