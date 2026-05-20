import { PortableText, PortableTextComponents } from '@portabletext/react'
import Image from 'next/image'

// Core components (1–16)
import CalloutBox from './CalloutBox'
import StatsBar from './StatsBar'
import NavigationCard from './NavigationCard'
import TopicNavigationGrid from './TopicNavigationGrid'
import CtaBlock from './CtaBlock'
import StepBlock from './StepBlock'
import ProConSplit from './ProConSplit'
import ClassificationCards from './ClassificationCards'
import CredentialStrip from './CredentialStrip'
import NdFamilyBox from './NdFamilyBox'
import SharehouseInsight from './SharehouseInsight'
import NeutralComparison from './NeutralComparison'
import PullQuote from './PullQuote'
import DoctorQuote from './DoctorQuote'
import NewspaperColumns from './NewspaperColumns'
import { PortableText } from '@portabletext/react'
import { portableTextComponents } from './portableTextConfig'

export default function PortableTextRenderer({ value }: any) {
  return <PortableText value={value} components={portableTextComponents} />
}

// Extended components (17–30)
import SectionCard from './SectionCard'
import HighlightedBullets from './HighlightedBullets'
import FancySectionHeading from './FancySectionHeading'
import Timeline from './Timeline'
import FAQ from './FAQ'
import FancyCard from './FancyCard'
import EvidenceList from './EvidenceList'
import StudyCard from './StudyCard'
import ProductCard from './ProductCard'
import KeyTakeaway from './KeyTakeaway'
import DataTable from './DataTable'
import BeforeAfterCard from './BeforeAfterCard'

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
    // ── Callouts & boxes ──────────────────────────────────────────
    calloutBox:               ({ value }) => <CalloutBox {...(value as any)} />,
    proConSplit:              ({ value }) => <ProConSplit {...(value as any)} />,
    neutralComparison:        ({ value }) => <NeutralComparison {...(value as any)} />,
    autismAdhdComparison:     ({ value }) => <NeutralComparison {...(value as any)} />,
    newspaperColumns:         ({ value }) => <NewspaperColumns {...(value as any)} />,
    neurodivergentInsightBox: ({ value }) => <CalloutBox variant="nd" label={value?.label} body={value?.body} />,

    // ── Navigation ───────────────────────────────────────────────
    navigationCard:           ({ value }) => <NavigationCard {...(value as any)} />,
    navigationCardGrid:       ({ value }) => (
      <div className="nc-grid">
        {(value?.cards ?? []).map((card: Block, i: number) => (
          <NavigationCard key={i} {...(card as any)} />
        ))}
      </div>
    ),
    topicNavigator:           ({ value }) => <TopicNavigationGrid items={value?.items ?? []} />,

    // ── Stats, steps, lists ──────────────────────────────────────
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

    // ── Quotes ───────────────────────────────────────────────────
    pullQuote:                ({ value }) => <PullQuote {...(value as any)} />,
    doctorQuote:              ({ value }) => <DoctorQuote {...(value as any)} />,

    // ── Classification & credentials ─────────────────────────────
    classificationCards:      ({ value }) => <ClassificationCards {...(value as any)} />,
    credentialStrip:          ({ value }) => <CredentialStrip items={value?.items ?? []} />,

    // ── ND Family ────────────────────────────────────────────────
    autismBox:                ({ value }) => <NdFamilyBox variant="autism" {...(value as any)} />,
    adhdBox:                  ({ value }) => <NdFamilyBox variant="adhd" {...(value as any)} />,
    auDhdBox:                 ({ value }) => <NdFamilyBox variant="audhd" {...(value as any)} />,
    sharehouseInsightBox:     ({ value }) => <SharehouseInsight {...(value as any)} />,

    // ── CTA ──────────────────────────────────────────────────────
    ctaBlock:                 ({ value }) => <CtaBlock {...(value as any)} />,

    // ── Extended components (17–30) ───────────────────────────────
    sectionBox:               ({ value }) => <SectionCard {...(value as any)} />,
    fancyHeading:             ({ value }) => <FancySectionHeading {...(value as any)} />,
    highlightedBullets:       ({ value }) => <HighlightedBullets {...(value as any)} />,
    phaseTimeline:            ({ value }) => <Timeline phases={value?.phases ?? []} heading={value?.heading} />,
    faqBlock:                 ({ value }) => <FAQ items={value?.items ?? []} heading={value?.heading} />,
    fancyCard:                ({ value }) => <FancyCard {...(value as any)} />,
    evidenceList:             ({ value }) => <EvidenceList items={value?.items ?? []} heading={value?.heading} />,
    studyCard:                ({ value }) => <StudyCard {...(value as any)} />,
    productCard:              ({ value }) => <ProductCard {...(value as any)} />,
    keyTakeaway:              ({ value }) => <KeyTakeaway items={value?.items ?? []} variant={value?.variant} title={value?.title} icon={value?.icon} numbered={value?.numbered} />,
    dataTable:                ({ value }) => <DataTable headers={value?.headers ?? []} rows={value?.rows ?? []} caption={value?.caption} captionSub={value?.captionSub} />,
    beforeAfterCard:          ({ value }) => <BeforeAfterCard {...(value as any)} />,

    // ── Image ────────────────────────────────────────────────────
    imageBlock: ({ value }) =>
      value?.image?.asset?.url ? (
        <figure className="image-block">
          <Image
            src={value.image.asset.url}
            alt={value.alt || ''}
            width={780}
            height={440}
            style={{ width: '100%', height: 'auto', borderRadius: 'var(--r-lg)' }}
          />
          {value.caption && <figcaption className="image-caption">{value.caption}</figcaption>}
        </figure>
      ) : null,
  },

  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer">{children}</a>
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
interface Props { value: PortableTextValue }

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