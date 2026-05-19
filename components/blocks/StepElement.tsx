interface Step {
  number: number | string
  heading: string
  body: string
}

interface Props {
  variant: 'v1' | 'v2' | 'v3'
  steps: Step[]
  coloured?: boolean
}

export default function StepElement({ variant = 'v1', steps = [], coloured }: Props) {
  const cls = `step step--${variant}${coloured ? ' step--coloured' : ''}`

  return (
    <div className={cls}>
      <ol className="step-list">
        {steps.map((step, i) => (
          <li key={i} className="step-item">
            <span className="step-number">{step.number ?? i + 1}</span>
            <div className="step-item-content">
              {step.heading && <h4 className="step-item-heading">{step.heading}</h4>}
              {step.body && <p className="step-item-body">{step.body}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
