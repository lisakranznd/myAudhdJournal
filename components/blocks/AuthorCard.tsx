import { createHash } from 'crypto'

const AUTHOR = {
  name: 'Lisa Kranz',
  credentials: 'Your credentials here',
  bio: 'Your bio here — one or two sentences about you and why you write about AuDHD sleep.',
  email: 'your-gravatar-email@example.com',
}

export default function AuthorCard() {
  const hash = createHash('md5').update(AUTHOR.email.trim().toLowerCase()).digest('hex')
  const gravatarUrl = `https://www.gravatar.com/avatar/${hash}?s=80&d=mp`

  return (
    <div className="author-card">
      <img className="author-avatar" src={gravatarUrl} alt={AUTHOR.name} width={80} height={80} />
      <div className="author-body">
        <div className="author-name">{AUTHOR.name}</div>
        {AUTHOR.credentials && <div className="author-credentials">{AUTHOR.credentials}</div>}
        {AUTHOR.bio && <p className="author-bio">{AUTHOR.bio}</p>}
      </div>
    </div>
  )
}