import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer-card section-card-shell">
        <div className="footer-glow" aria-hidden="true" />

        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-info">
              <div className="footer-company">Kontra Creative Co.</div>
              <div className="footer-location">Lisbon - Portugal</div>
              <a href="mailto:hello@kontra.studio" className="footer-email">
                hello@kontra.studio
              </a>
            </div>

            <div className="footer-columns">
              <div className="footer-col">
                <span className="mono-label footer-col__title">INDEX</span>
                <ul className="footer-col__list">
                  <li>
                    <Link to="/" className="footer-link">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/work" className="footer-link">
                      Work
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="footer-link">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link to="/studio" className="footer-link">
                      Studio
                    </Link>
                  </li>
                  <li>
                    <Link to="/blogs" className="footer-link">
                      Blogs
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="footer-link">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <span className="mono-label footer-col__title">LEGAL</span>
                <ul className="footer-col__list">
                  <li>
                    <Link to="/legal#privacy" className="footer-link">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/legal#terms" className="footer-link">
                      Terms
                    </Link>
                  </li>
                  <li>
                    <Link to="/legal#cookies" className="footer-link">
                      Cookies
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <span className="mono-label footer-col__title">SOCIALS</span>
                <ul className="footer-col__list">
                  <li>
                    <a
                      href="https://www.framer.com"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-link"
                    >
                      Framer ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://contra.com"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-link"
                    >
                      Contra ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-link"
                    >
                      X ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-wordmark" aria-hidden="true">
            Kontra
            <span className="footer-wordmark__badge">®</span>
          </div>

          <div className="footer-meta mono-label">
            <span>© 2026 KONTRA CREATIVE CO.</span>
            <span>BUILT IN FRAMER</span>
            <span className="footer-coords">38.7223° N, 9.1393° W</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
