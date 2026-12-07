import './Pages.css'

export default function LegalPage() {
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ LEGAL ]</span>
          <h1 className="display-section">
            Legal<span className="accent-dot">.</span>
          </h1>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container legal-stack">
          <div id="privacy" className="legal-block">
            <span className="mono-label case-label">01 — PRIVACY POLICY</span>
            <h2 className="legal-heading">Privacy Policy</h2>
            <p className="case-copy">
              Kontra Creative Co. respects your privacy. Any project brief or
              contact details submitted through our estimate form are used
              exclusively to respond to your inquiry and are never sold or
              shared with third parties.
            </p>
          </div>

          <div id="terms" className="legal-block">
            <span className="mono-label case-label">02 — TERMS OF USE</span>
            <h2 className="legal-heading">Terms &amp; Conditions</h2>
            <p className="case-copy">
              All brand systems, motion studies, and visual assets presented on
              this site are the intellectual property of Kontra Creative Co. and
              our respective clients. Project engagements are governed by a
              signed Master Services Agreement.
            </p>
          </div>

          <div id="cookies" className="legal-block">
            <span className="mono-label case-label">03 — COOKIES</span>
            <h2 className="legal-heading">Cookie Notice</h2>
            <p className="case-copy">
              We use minimal essential storage to keep navigation smooth and do
              not run invasive cross-site advertising trackers.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
