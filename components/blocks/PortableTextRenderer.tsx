import { PortableText, PortableTextComponents } from '@portabletext/react'
import Image from 'next/image'
import CalloutBox from './CalloutBox'
import ProConSplit from './ProConSplit'
import NavigationCard from './NavigationCard'
import TopicNavigationGrid from './TopicNavigationGrid'
import ClassificationCard from './ClassificationCards'
import CredentialStrip from './CredentialStrip'
import CtaBlock from './CtaBlock'
import StepElement from './StepBlock'
import NdFamilyBox from './NdFamilyBox'
import SharehouseInsight from './SharehouseInsight'
import ComparisonBlock from './NeutralComparison'
import NewspaperColumns from './NewspaperColumns'
import DocumentQuote from './DoctorQuote'
import StatsBar from './StatsBar'
import PullQuote from './PullQuote'

const components: PortableTextComponents = {
  types: {
    // Callouts & content boxes
    calloutBox:             ({ value }) => <CalloutBox {...value} />,
    proConSplit:            ({ value }) => <ProConSplit {...value} />,
    neutralComparison:      ({ value }) => <ComparisonBlock {...value} />,
    newspaperColumns:       ({ value }) => <NewspaperColumns {...value} />,

    // Navigation
    navigationCard:         ({ value }) => <NavigationCard {...value} />,
    navigationCardGrid:     ({ value }) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        {value?.cards?.map((card: Record<string, unknown>, i: number) => (
          <NavigationCard key={i} {...card as any} />
        ))}
      </div>
    ),
    topicNavigator:         ({ value }) => <TopicNavigationGrid items={value?.items ?? []} />,

    // Stats, steps, lists
    statsBar:               ({ value }) => <StatsBar stats={value?.stats ?? []} heading={value?.heading} />,
    stepBlock:              ({ value }) => <StepElement variant={value?.variant} steps={value?.steps ?? []} />,
    checklistBlock:         ({ value }) => (
      <div className="checklist" style={{ marginBottom: '2rem' }}>
        {value?.heading && <h3 style={{ marginBottom: '0.75rem' }}>{value.heading}</h3>}
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {value?.items?.map((item: string, i: number) => (
            <li key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--gold)', fontWeight: 700, flexShrink: 0 }}>✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
    evidenceList:           () => null,
    phaseTimeline:          () => null,

    // Quotes
    pullQuote:              ({ value }) => <PullQuote {...value} />,
    doctorQuote:            ({ value }) => <DocumentQuote {...value} />,

    // Classification
    classificationCards:    ({ value }) => <ClassificationCard cards={(...value as any) []} />,
    credentialStrip:        ({ value }) => <CredentialStrip items={value?.items ?? []} />,

    // ND Family boxes
    autismBox:              ({ value }) => <NdFamilyBox variant="autism" {...(value as any)} />,
    adhdBox:                ({ value }) => <NdFamilyBox variant="adhd" {...value} />,
    auDhdBox:               ({ value }) => <NdFamilyBox variant="audhd" {...value} />,
    autismAdhdComparison:   ({ value }) => <Neutralcomparison{...(value as any)} />,
    neurodivergentInsightBox: ({ value }) => <CalloutBox variant="teal" label={value?.label} body={value?.body} />,
    sharehouseInsightBox:   ({ value }) => <SharehouseInsight {...value} />,

    // CTA
    ctaBlock:               ({ value }) => <CtaBlock {...value} />,

    // Image
    imageBlock: ({ value }) => value?.image?.asset?.url ? (
      <figure style={{ marginBottom: '2rem' }}>
        <Image
          src={value.image.asset.url}
          alt={value.alt || ''}
          width={780}
          height={440}
          style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-lg)' }}
        />
        {value.caption && (
          <figcaption style={{ fontSize: '0.82rem', color: 'var(--grey-mid)', textAlign: 'center', marginTop: '0.5rem' }}>
            {value.caption}
          </figcaption>
        )}
      </figure>
    ) : null,

    // Fallbacks
    sectionBox: () => null,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
    citation: ({ value }) => (
      <a href="#citation" id={`ref-${value?.refId}`}>[{value?.refId}]</a>
    ),
  },
  block: {
    h1: ({ children }) => <h1>{children}</h1>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    normal: ({ children }) => <p>{children}</p>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
}

type PortableTextValue = any[] // eslint-disable-line @typescript-eslint/no-explicit-any

interface Props {
  value: PortableTextValue
}

export default function PortableTextRenderer({ value }: Props) {
  if (!value) return null
  return (
    <div className="post-body">
      <PortableText value={value} components={components} />
    </div>
  )
}