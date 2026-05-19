'use client'

import { PortableText } from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/types'
import NewspaperColumns from './NewspaperColumns'
import ProConSplit from './ProConSplit'
import PullQuote from './PullQuote'
import SharehouseInsight from './SharehouseInsight'
import StatsBar from './StatsBar'
import StepBlock from './StepBlock'
import TopicNavigationGrid from './TopicNavigationGrid'

const components = {
  types: {
    newspaperColumns: ({ value }: any) => <NewspaperColumns {...value} />,
    proConSplit: ({ value }: any) => <ProConSplit {...value} />,
    pullQuote: ({ value }: any) => <PullQuote {...value} />,
    sharehouseInsight: ({ value }: any) => <SharehouseInsight {...value} />,
    statsBar: ({ value }: any) => <StatsBar {...value} />,
    stepBlock: ({ value }: any) => <StepBlock {...value} />,
    topicNavigationGrid: ({ value }: any) => <TopicNavigationGrid {...value} />,
  },
}

interface Props { value: PortableTextBlock[] | unknown[] }

export default function PortableTextRenderer({ value }: Props) {
  return (
    <div className="portable-text">
      <PortableText value={value as PortableTextBlock[]} components={components} />
    </div>
  )
}
