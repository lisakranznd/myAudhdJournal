interface Props { quote: string; name?: string; role?: string; citationSummary?: string }

export default function DoctorQuote({ quote, name, role, citationSummary }: Props) {
  const initial = name ? name.charAt(0).toUpperCase() : '?'
  return (
    <div className="docquote">
      <p className="dq-text">"{quote}"</p>
      {(name || role) && (
        <div className="dq-attr">
          <div className="dq-avatar">{initial}</div>
          <div>
            {name && <div className="dq-name">{name}</div>}
            {role && <div className="dq-role">{role}</div>}
          </div>
        </div>
      )}
      {citationSummary && <div className="dq-cite">{citationSummary}</div>}
    </div>
  )
}
