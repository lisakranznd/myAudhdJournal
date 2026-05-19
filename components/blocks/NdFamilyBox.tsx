type NdVariant = 'autism' | 'adhd' | 'audhd'

const VARIANT_LABELS: Record<NdVariant, string> = {
  autism: 'Autism',
  adhd: 'ADHD',
  audhd: 'AuDHD',
}

interface Props {
  variant: NdVariant
  heading: string
  body: string
  topLabel?: string
  sideLabel?: string
}

export default function NdFamilyBox({ variant = 'audhd', heading, body, topLabel, sideLabel }: Props) {
  return (
    <div className={`ndfamily ndfamily--${variant}`}>
      <span className="ndfamily-top-badge">
        {VARIANT_LABELS[variant]} {topLabel || 'Perspective'}
      </span>
      {sideLabel && (
        <span className="ndfamily-side-badge">{sideLabel}</span>
      )}
      <h3 className="ndfamily-heading">{heading}</h3>
      <p className="ndfamily-body">{body}</p>
    </div>
  )
}
