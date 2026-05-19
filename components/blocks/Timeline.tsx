type MarkerColour = 'gold' | 'blue' | 'green' | 'teal' | 'amber'
interface Phase { number?: number | string; markerColour?: MarkerColour; phase?: string; heading: string; body: string }
interface Props { heading?: string; phases: Phase[] }
const markerMap: Record<string, string> = { gold: 'tm-gold', blue: 'tm-blue', green: 'tm-green', teal: 'tm-teal', amber: 'tm-amber' }
export default function Timeline({ heading, phases }: Props) {
  if (!phases?.length) return null
  return (
    <div style={{ marginBottom: '2rem' }}>
      {heading && <h3 style={{ fontFamily: 'var(--f-head)', fontSize: '1.1rem', color: 'var(--navy)', marginBottom: '1.25rem' }}>{heading}</h3>}
      <div className="timeline">
        {phases.map((p, i) => (
          <div key={i} className="tl-item">
            <div className={`tl-marker ${markerMap[p.markerColour || 'gold']}`}>{p.number ?? i + 1}</div>
            <div className="tl-content">
              {p.phase && <div className="tl-phase">{p.phase}</div>}
              <div className="tl-head">{p.heading}</div>
              <div className="tl-body">{p.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
