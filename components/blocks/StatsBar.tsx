interface Stat {
  value: string
  label: string
  source?: string
}

interface Props {
  heading?: string
  stats: Stat[]
}

export default function StatsBar({ heading, stats }: Props) {
  if (!stats?.length) return null
  return (
    <div className="statsbar">
      {heading && <h3 className="statsbar-heading">{heading}</h3>}
      <div className="statsbar-grid">
        {stats.map((stat, i) => (
          <div key={i} className="statsbar-item">
            <span className="statsbar-value">{stat.value}</span>
            <span className="statsbar-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}