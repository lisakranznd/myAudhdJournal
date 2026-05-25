export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-logo">8hr Sleep</div>
      <div className="footer-divider" />
      <p className="footer-tagline">
        Science-backed sleep optimisation for AuDHD adults.
        <br />
        Evidence-based strategies that actually work with your neurodivergent brain.
      </p>
      <p className="footer-copyright">
        &copy; {year} 8hr Sleep. All rights reserved.
      </p>
    </footer>
  )
}
