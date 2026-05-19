interface Column {
  heading?: string
  body?: string
}

interface Props {
  columns: Column[]
}

export default function NewspaperColumns({ columns = [] }: Props) {
  const count = columns.length
  const variantClass = count >= 3 ? 'newspaper--3col' : 'newspaper--2col'

  return (
    <div className={`newspaper ${variantClass}`}>
      <div className="newspaper-grid">
        {columns.map((col, i) => (
          <div key={i} className="newspaper-col">
            {col.heading && <h4 className="newspaper-col-heading">{col.heading}</h4>}
            {col.body && <p className="newspaper-col-body">{col.body}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
