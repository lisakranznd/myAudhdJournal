import { createHash } from 'crypto'

interface Props {
  name: string
  bio?: string
  email?: string
}

export default function AuthorCard({ name, bio, email }: Props) {
  const hash = email
    ? createHash('md5').update(email.trim().toLowerCase()).digest('hex')
    : null
  const gravatarUrl = hash
    ? `https://www.gravatar.com/avatar/${hash}?s=80&d=mp`
    : null

  return (
    <div className="author-card">
      {gravatarUrl && (
        <img className="author-avatar" src={gravatarUrl} alt={name} width={80} height={80} />
      )}
      <div className="author-body">
        <div className="author-name">{name}</div>
        {bio && <p className="author-bio">{bio}</p>}
      </div>
    </div>
  )
}