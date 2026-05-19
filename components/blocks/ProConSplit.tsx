import Image from 'next/image'

interface Props {
  pros: string[]
  cons: string[]
  image?: string
}

export default function ProConSplit({ pros = [], cons = [], image }: Props) {
  return (
    <div className={`procon${image ? ' procon--has-image' : ''}`}>
      {image && (
        <div className="procon-image-wrap">
          <Image src={image} alt="ProCon" fill style={{ objectFit: 'cover' }} />
        </div>
      )}
      {!image && (
        <div className="procon-image-wrap">
          <div className="procon-fallback-img">8hr</div>
        </div>
      )}
      <div className="procon-grid">
        <div className="procon-col procon-col--pros">
          <h3 className="procon-col-heading">Pros</h3>
          <ul className="procon-list">
            {pros.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="procon-divider" />
        <div className="procon-col procon-col--cons">
          <h3 className="procon-col-heading">Cons</h3>
          <ul className="procon-list">
            {cons.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
