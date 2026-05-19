type CardVariant = 'blue' | 'green' | 'gold' | 'red' | 'grey'

interface Props {
  variant: CardVariant
  heading: string
  subheading?: string
  body?: string
  icon?: string
}

export default function ClassificationCard({ variant = 'blue', heading, subheading, body, icon }: Props) {
  return (
    <div className={`classcard classcard--${variant}`}>
      {icon && <span className="classcard-icon">{icon}</span>}
      <h3 className="classcard-heading">{heading}</h3>
      {subheading && <p className="classcard-subheading">{subheading}</p>}
      {body && <p className="classcard-body">{body}</p>}
    </div>
  )
}
