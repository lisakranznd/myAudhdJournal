import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <Link href="/">
        <Image
          src="/logo.png"
          alt="8hrSleep — Sleep for Neurodivergence"
          height={48}
          width={240}
          style={{ objectFit: 'contain', margin: '0 auto' }}
        />
      </Link>
      <div className="footer-divider" />
      <p className="footer-tagline">
        Science-backed sleep optimisation for AuDHD adults.<br />
        Evidence-based strategies that actually work with your neurodivergent brain.
      </p>
      <p className="footer-copyright">
        © {new Date().getFullYear()} 8hr Sleep. All rights reserved.
      </p>
    </footer>
  )
}