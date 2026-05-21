import { createHash } from 'crypto'

export const AUTHOR = {
  name: 'Lisa Kranz',
  credentials: 'AuDHD | Late-diagnosed',
  bio: 'Late-diagnosed Autistic and ADHDer. I spent the first half of my life not knowing that my sleep, my energy, and my nervous system all followed different rules. 8hrsleep.com is the resource I needed and didn\'t have.',
  email: 'your-gravatar-email@example.com',
}

const hash = createHash('md5').update(AUTHOR.email.trim().toLowerCase()).digest('hex')
export const gravatarUrl = `https://www.gravatar.com/avatar/${hash}?s=40&d=mp`