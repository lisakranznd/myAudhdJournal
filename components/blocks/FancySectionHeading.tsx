import { PortableText } from '@portabletext/react'
import CalloutBox from './CalloutBox'
import ClassificationCards from './ClassificationCards'
import EvidenceList from './EvidenceList'
import NdFamilyBoxGroup from './NdFamilyBoxGroup'
import NeutralComparison from './NeutralComparison'
import StudyCard from './StudyCard'

const contentComponents = {
  types: {
    calloutBox:          ({ value }: any) => <CalloutBox {...value} />,
    classificationCards: ({ value }: any) => <ClassificationCards {...value} />,
    evidenceList:        ({ value }: any) => <EvidenceList items={value?.items ?? []} heading={value?.heading} />,
    ndFamilyBoxGroup:    ({ value }: any) => <NdFamilyBoxGroup {...value} />,
    neutralComparison:   ({ value }: any) => <NeutralComparison {...value} />,
    studyCard:           ({ value }: any) => <StudyCard {...value} />,
    checklistBlock:      ({ value }: any) => (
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