interface Card { variant: 'gold' | 'blue' | 'green' | 'red' | 'grey'; heading: string; subheading?: string; body?: string }
interface Props { cards: Card[] }

export default function ClassificationCards({ cards }: Props) {
  return (
    <div className="classification-cards">
      {(cards ?? []).map((card, i) => (
        <div key={i} className={`class-card cc-${card.variant}`}>
          <div className="cc-head">{card.heading}</div>
          {card.subheading && <div className="cc-sub">{card.subheading}</div>}
          {card.body && <p className="cc-body">{card.body}</p>}
        </div>
      ))}
    </div>
  )
}
