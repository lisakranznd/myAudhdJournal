import NdFamilyBox from './NdFamilyBox'

interface BoxData { heading: string; body: string }

interface Props {
  topLabel?: string
  adhdBox?: BoxData
  auDhdBox?: BoxData
  autismBox?: BoxData
}

export default function NdFamilyBoxGroup({ topLabel, adhdBox, auDhdBox, autismBox }: Props) {
  return (
    <div style={{ position: 'relative', marginTop: '1.75rem', marginBottom: '2rem', overflow: 'visible' }}>
      {topLabel && <span className="nd-top">{topLabel}</span>}
      <div className="nd-grid">
        {adhdBox   && <NdFamilyBox variant="adhd"   heading={adhdBox.heading}   body={adhdBox.body} />}
        {auDhdBox  && <NdFamilyBox variant="audhd"  heading={auDhdBox.heading}  body={auDhdBox.body} />}
        {autismBox && <NdFamilyBox variant="autism" heading={autismBox.heading} body={autismBox.body} />}
      </div>
    </div>
  )
}