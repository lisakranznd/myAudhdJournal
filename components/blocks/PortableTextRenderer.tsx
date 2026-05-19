import { PortableText, PortableTextComponents } from '@portabletext/react'
import Image from 'next/image'
import CalloutBox from './CalloutBox'
import ProConSplit from './ProConSplit'
import NavigationCard from './NavigationCard'
import TopicNavigationGrid from './TopicNavigationGrid'
import ClassificationCards from './ClassificationCards'
import CredentialStrip from './CredentialStrip'
import CtaBlock from './CtaBlock'
import StepBlock from './StepBlock'
import NdFamilyBox from './NdFamilyBox'
import SharehouseInsight from './SharehouseInsight'
import NeutralComparison from './NeutralComparison'
import NewspaperColumns from './NewspaperColumns'
import DoctorQuote from './DoctorQuote'
import StatsBar from './StatsBar'
import PullQuote from './PullQuote'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Block = any

function groupIntoSections(blocks: Block[]): Block[][] {
  const sections: Block[][] = []
  let current: Block[] = []
  for (const block of blocks) {
    if (block._type === 'block' && block.style === 'h2') {
      if (current.length > 0) sections.push(current)
      current = [block]
    } else {
      current.push(block)
    }
  }
  if (current.length > 0) sections.push(current)
  return sections
}

const components: PortableTextComponents = {
  types: {
    calloutBox:               ({ value }) => <CalloutBox {...(value as any)} />,
    proConSplit:              ({ value }) => <ProConSplit {...(value as any)} />,
    neutralComparison:        ({ value }) => <NeutralComparison {...(value as any)} />,
    newspaperColumns:         ({ value }) => <NewspaperColumns {...(value as any)} />,

    navigationCard:           ({ value }) => <NavigationCard {...(value as any)} />,
    navigationCardGrid:       ({ value }) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        {(value?.cards ?? []).map((card: Block, i: number) => (
          <NavigationCard key={i} {...(card as any)} />
        ))}
      </div>
    ),
    topicNavigator:           ({ value }) => <TopicNavigationGrid items={value?.items ?? []} />,

    statsBar:                 ({ value }) => <StatsBar stats={value?.stats ?? []} heading={value?.heading} />,
    stepBlock:                ({ value }) => <StepBlock variant={value?.variant ?? 'v1'} steps={value?.steps ?? []} />,
    checklistBlock:           ({ value }) => (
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

    pullQuote:                ({ value }) => <PullQuote {...(value as any)} />,
    doctorQuote:              ({ value }) => <DoctorQuote {...(value as any)} />,

    classificationCards:      ({ value }) => <ClassificationCards {...(value as any)} />,
    credentialStrip:          ({ value }) => <CredentialStrip items={value?.items ?? []} />,

    autismBox:                ({ value }) => <NdFamilyBox variant="autism" {...(value as any)} />,
    adhdBox:                  ({ value }) => <NdFamilyBox variant="adhd" {...(value as any)} />,
    auDhdBox:                 ({ value }) => <NdFamilyBox variant="audhd" {...(value as any)} />,
    autismAdhdComparison:     ({ value }) => <NeutralComparison {...(value as any)} />,
    neurodivergentInsightBox: ({ value }) => <CalloutBox variant="teal" label={value?.label} body={value?.body} />,
    sharehouseInsightBox:     ({ value }) => <SharehouseInsight {...(value as any)} />,

    ctaBlock:                 ({ value }) => <CtaBlock {...(value as any)} />,

    imageBlock: ({ value }) =>
      value?.image?.asset?.url ? (
        <figure className="image-block">
          <Image
            src={value.image.asset.url}
            alt={value.alt || ''}
            width={780}
            height={440}
            style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-lg)' }}
          />
          {value.caption && (
            <figcaption className="image-caption">{value.caption}</figcaption>
          )}
        </figure>
      ) : null,

    evidenceList:  () => null,
    phaseTimeline: () => null,
    sectionBox:    () => null,
  },

  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
    citation: ({ children, value }) => (
      <>
        {children}
        <sup>
          <a href="#citations" id={`ref-${value?.refId}`} className="citation-link">
            [{value?.refId}]
          </a>
        </sup>
      </>
    ),
  },

  block: {
    h1:         ({ children }) => <h1>{children}</h1>,
    h2:         ({ children }) => <h2>{children}</h2>,
    h3:         ({ children }) => <h3>{children}</h3>,
    h4:         ({ children }) => <h4>{children}</h4>,
    normal:     ({ children }) => <p>{children}</p>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PortableTextValue = any[]

interface Props {
  value: PortableTextValue
}

export default function PortableTextRenderer({ value }: Props) {
  if (!value?.length) return null
  const sections = groupIntoSections(value)
  return (
    <div className="post-body">
      {sections.map((section, i) => (
        <section key={i} className="post-section">
          <PortableText value={section} components={components} />
        </section>
      ))}
    </div>
  )
}
