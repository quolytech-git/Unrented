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
              <div className="footer-company">Unrented by QuolyTech</div>
              <div className="footer-location">unrented.quolytech.com</div>
              <a href="mailto:hello@quolytech.com" className="footer-email">
                hello@quolytech.com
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
                      Tools
                    </Link>
                  </li>
                  <li>
                    <Link to="/services" className="footer-link">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link to="/studio" className="footer-link">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/blogs" className="footer-link">
                      Notes
                    </Link>
                  </li>
                  <li>
                    <Link to="/pricing" className="footer-link">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link to="/builders" className="footer-link">
                      Builders
                    </Link>
                  </li>
                  <li>
                    <Link to="/developers" className="footer-link">
                      Developers
                    </Link>
                  </li>
                  <li>
                    <Link to="/support" className="footer-link">
                      Support
                    </Link>
                  </li>
                  <li>
                    <Link to="/submit" className="footer-link">
                      Submit a Repo
                    </Link>
                  </li>
                  <li>
                    <Link to="/login" className="footer-link">
                      Sign in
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
                    <Link to="/support#billing" className="footer-link">
                      Cancel a plan
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <span className="mono-label footer-col__title">SOCIALS</span>
                <ul className="footer-col__list">
                  <li>
                    <a
                      href="https://github.com/quolytech-git"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-link"
                    >
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://quolytech.com"
                      target="_blank"
                      rel="noreferrer"
                      className="footer-link"
                    >
                      QuolyTech ↗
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
            Unrented
            <span className="footer-wordmark__badge">®</span>
          </div>

          <div className="footer-meta mono-label">
            <span>© 2026 QUOLYTECH — UNRENTED</span>
            <span>TOOLS YOU OWN, NOT RENT.</span>
            <span className="footer-coords">UNRENTED.QUOLYTECH.COM</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
