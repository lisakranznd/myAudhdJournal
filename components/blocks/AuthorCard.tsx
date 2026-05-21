import { createHash } from 'crypto'

const AUTHOR = {
  name: 'Lisa Kranz',
  credentials: 'Late Diagnonsed as AuDHD.',
  bio: 'I want to validate the struggle, challenge the stigma, and share the skills that help us not just survive, but build something of our own.',
  email: 'lisa.kranz.nd@gmail.com',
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