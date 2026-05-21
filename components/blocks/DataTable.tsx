type StatusColour = 'green' | 'amber' | 'blue' | 'red'
interface Cell { text: string; status?: StatusColour }
interface Props { caption?: string; captionSub?: string; headers: string[]; rows: any[] }
const statusClass: Record<StatusColour, string> = { green: 'tp-green', amber: 'tp-amber', blue: 'tp-blue', red: 'tp-red' }

export default function DataTable({ caption, captionSub, headers, rows }: Props) {
  return (
    <div className="dtable-wrap">
      {caption && (
        <div className="dtable-cap">
          <strong style={{ fontFamily: 'var(--f-head)', color: 'var(--navy)' }}>{caption}</strong>
          {captionSub && <div className="dtable-cap-sub">{captionSub}</div>}
        </div>
      )}
      <div className="dtable-scroll">
        <table className="dtable">
          <thead>
            <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {(row.cells ?? row).map((cell: any, j: number) => (
                  <td key={j}>
                    {typeof cell === 'string'
                      ? cell
                      : <span className={`td-pill ${statusClass[(cell.status || 'blue') as StatusColour]}`}>{cell.text}</span>

                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
 