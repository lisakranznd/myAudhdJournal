import { PortableText } from '@portabletext/react'
import CalloutBox from './CalloutBox'
import ChecklistBlock from './ChecklistBlock'
import NdFamilyBoxGroup from './NdFamilyBoxGroup'
import ClassificationCards from './ClassificationCards'
import EvidenceList from './EvidenceList'
import StudyCard from './StudyCard'
import NeutralComparison from './NeutralComparison'

// Inline renderer for content inside the white body section.
// fancyHeading is intentionally excluded — it cannot contain itself.
const contentComponents = {
  types: {
    calloutBox:          ({ value }: any) => <CalloutBox {...value} />,
    checklistBlock:      ({ value }: any) => <ChecklistBlock {...value} />,
    ndFamilyBoxGroup:    ({ value }: any) => <NdFamilyBoxGroup {...value} />,
    classificationCards: ({ value }: any) => <ClassificationCards {...value} />,
    evidenceList:        ({ value }: any) => <EvidenceList {...value} />,
    studyCard:           ({ value }: any) => <StudyCard {...value} />,
    neutralComparison:   ({ value }: any) => <NeutralComparison {...value} />,
  }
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
  rightSub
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