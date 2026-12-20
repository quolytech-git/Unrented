import { submit } from '../api'
import { useState } from 'react'
import { motion } from 'framer-motion'
import PrivacyNote from '../components/PrivacyNote'
import ActionButton from '../components/ActionButton'
import { useTools } from '../context/ToolsContext'
import './Pages.css'

export default function SupportPage() {
  const { tools } = useTools()
  const APP_CHOICES = [
    'The Unrented website itself',
    ...tools.map((p) => p.title),
    'Something else — feedback or idea',
  ]
  const [selectedApp, setSelectedApp] = useState(APP_CHOICES[0])
  const [details, setDetails] = useState('')
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!details.trim()) return
    if (await submit('support', { selectedApp, details, email })) setSent(true)
  }

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ SUPPORT &amp; BUG REPORTS ]</span>
          <h1 className="display-section">
            Support<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Report a bug in any Unrented tool, request a refund, or manage your
            shared balance—with zero support hoops.
          </p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <div id="billing" className="contact-info-block">
                <span className="mono-label case-label">CANCEL A PLAN</span>
                <p className="case-copy">
                  Open your billing portal and press Cancel plan. Your balance
                  stays active until the end of the paid month, and trials end
                  with zero charge.
                </p>
              </div>
              <div className="contact-info-block">
                <span className="mono-label case-label">HUMAN SUPPORT</span>
                <a href="mailto:hello@quolytech.com" className="contact-email">
                  hello@quolytech.com
                </a>
              </div>
              <div className="contact-info-block">
                <span className="mono-label case-label">DATA OWNERSHIP</span>
                <p className="case-copy">
                  Export your full database or delete your account anytime—no
                  retention dark patterns.
                </p>
              </div>
            </div>

            {sent ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="mono-label contact-success__tag">[ REPORT SENT ]</span>
                <h2 className="contact-success__title">
                  Got it. Our maintainers will review this today.
                </h2>
                <p className="case-copy">Tool: {selectedApp}</p>
                <ActionButton
                  onClick={() => {
                    setSent(false)
                    setDetails('')
                    setEmail('')
                  }}
                  variant="dark"
                >
                  REPORT ANOTHER
                </ActionButton>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <span className="mono-label case-label">WHICH TOOL?</span>
                  <div className="form-pills">
                    {APP_CHOICES.map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setSelectedApp(choice)}
                        className={`filter-pill mono-label ${
                          selectedApp === choice ? 'filter-pill--active' : ''
                        }`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="form-field">
                  <span className="mono-label case-label">WHAT&apos;S HAPPENING? *</span>
                  <textarea
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Steps to reproduce, browser/OS, or what you expected..."
                  />
                </label>

                <label className="form-field">
                  <span className="mono-label case-label">
                    EMAIL (OPTIONAL — SO WE CAN TELL YOU IT&apos;S FIXED)
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                  />
                </label>

                <PrivacyNote>We use these details to answer you.</PrivacyNote>
                <ActionButton type="submit" variant="orange">
                  SEND REPORT
                </ActionButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
