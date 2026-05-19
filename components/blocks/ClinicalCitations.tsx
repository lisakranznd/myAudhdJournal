interface CitationItem {
  number: number | string
  href: string
  label: string
  summary?: string
}

interface Props {
  items: CitationItem[]
}

export default function ClinicalCitations({ items = [] }: Props) {
  return (
    <div className="citations">
      <h4 className="citations-heading">References</h4>
      <ol className="citations-list">
        {items.map((item, i) => (
          <li key={i} className="citations-item">
            <span className="citations-badge">{item.number ?? i + 1}</span>
            <div className="citations-item-content">
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="citations-link">
                {item.label}
              </a>
              {item.summary && <p className="citations-summary">{item.summary}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
