type IconColour = 'gold' | 'blue' | 'teal' | 'dk'
interface FAQItem { question: string; answer: string; iconColour?: IconColour }
interface Props { heading?: string; items: FAQItem[] }
const iconMap: Record<string, string> = { gold: 'faq-icon-gold', blue: 'faq-icon-blue', teal: 'faq-icon-teal', dk: 'faq-icon-dk' }
export default function FAQ({ heading, items }: Props) {
  if (!items?.length) return null
  return (
    <div style={{ marginBottom: '2rem' }}>
      {heading && <h3 style={{ fontFamily: 'var(--f-head)', fontSize: '1.1rem', color: 'var(--navy)', marginBottom: '1.25rem' }}>{heading}</h3>}
      <div className="faq">
        {items.map((item, i) => (
          <div key={i} className="faq-item">
            <div className="faq-q">
              <span className={`faq-icon ${iconMap[item.iconColour || 'gold']}`}>?</span>
              {item.question}
            </div>
            <div className="faq-a">{item.answer}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
