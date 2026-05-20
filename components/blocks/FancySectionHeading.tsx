import { PortableText } from '@portabletext/react'
import CalloutBox from './CalloutBox'
import ClassificationCards from './ClassificationCards'
import EvidenceList from './EvidenceList'
import NeutralComparison from './NeutralComparison'
import StudyCard from './StudyCard'

// Inline renderer for content inside the white body section.
// ndFamilyBoxGroup and checklistBlock are rendered inline here
// to avoid circular imports. fancyHeading cannot contain itself.
const contentComponents = {
  types: {

    calloutBox: ({ value }: any) => (
      <CalloutBox {...value} />
    ),

    classificationCards: ({ value }: any) => (
      <ClassificationCards {...value} />
    ),

    evidenceList: ({ value }: any) => (
      <EvidenceList items={value?.items ?? []} heading={value?.heading} />
    ),

    neutralComparison: ({ value }: any) => (
      <NeutralComparison {...value} />
    ),

    studyCard: ({ value }: any) => (
      <StudyCard {...value} />
    ),

    checklistBlock: ({ value }: any) => (
      <div className="checklist">
        {value?.heading && <h3 className="checklist-heading">{value.heading}</h3>}
        <ul className="checklist-list">
          {(value?.items ?? []).map((item: string, i: number) => (
            <li key={i} className="checklist-item">
              <span className="checklist-tick">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),

    ndFamilyBoxGroup: ({ value }: any) => (
      <div style={{ position: 'relative', marginTop: '1.75rem', marginBottom: '2rem', overflow: 'visible' }}>
        {value?.topLabel && <span className="nd-top">{value.topLabel}</span>}
        <div className="nd-grid">
          {value?.adhdBox && (
            <div className="nd-outer">
              <span className="nd-top">ADHD</span>
              <span className="nd-side">ADHD</span>
              <div className="nd-adhd-card">
                <h3 className="nd-head">{value.adhdBox.heading}</h3>
                <p className="nd-body">{value.adhdBox.body}</p>
              </div>
            </div>
          )}
          {value?.auDhdBox && (
            <div className="nd-outer">
              <span className="nd-top">AuDHD</span>
              <span className="nd-side">AuDHD</span>
              <div className="nd-audhd-card">
                <h3 className="nd-head">{value.auDhdBox.heading}</h3>
                <p className="nd-body">{value.auDhdBox.body}</p>
              </div>
            </div>
          )}
          {value?.autismBox && (
            <div className="nd-outer">
              <span className="nd-top">Autism</span>
              <span className="nd-side">ASD</span>
              <div className="nd-autism-card">
                <h3 className="nd-head">{value.autismBox.heading}</h3>
                <p className="nd-body">{value.autismBox.body}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    ),

  },

  block: {
    normal: ({ children }: any) => <p>{children}</p>,
    h3:     ({ children }: any) => <h3>{children}</h3>,
  },
}

type Variant = 'gold' | 'dark' | 'blue' | 'teal' | 'audhd'

interface Props {
  variant?: Variant
  eyebrow?: string
  heading: string
  subheading?: string
  content?: any[]
  rightValue?: string
  rightLabel?: string
  rightSub?: string
}

export default function FancySectionHeading({
  variant = 'gold',
  eyebrow,
  heading,
  subheading,
  content,
  rightValue,
  rightLabel,
  rightSub,
}: Props) {
  return (
    <div className="fshc-wrap">
      <div className={`fshc-head fshc-head-${variant}`}>
        <div className="fshc-head-left">
          {eyebrow && <div className="fshc-eyebrow">{eyebrow}</div>}
          <div className="fshc-heading">{heading}</div>
          {subheading && <div className="fshc-sub">{subheading}</div>}
        </div>
        {rightValue && (
          <div className="fshc-right">
            <div className="fshc-right-value">{rightValue}</div>
            {rightLabel && <div className="fshc-right-label">{rightLabel}</div>}
            {rightSub && <div className="fshc-right-sub">{rightSub}</div>}
          </div>
        )}
      </div>
      {content && content.length > 0 && (
        <div className="fshc-body">
          <div className={`fshc-body-rule fshc-body-rule-${variant}`} />
          <PortableText value={content} components={contentComponents} />
        </div>
      )}
    </div>
  )
}