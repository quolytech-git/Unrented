import { useState } from 'react'
import { motion } from 'framer-motion'
import ActionButton from '../components/ActionButton'
import './Pages.css'

const SCOPES = ['Brand Strategy', 'Visual Identity', 'Web Design & Dev', 'Motion Systems']
const BUDGETS = ['$4k — $8k', '$8k — $15k', '$15k — $30k', '$30k+']

export default function ContactPage() {
  const [selectedScopes, setSelectedScopes] = useState(['Visual Identity'])
  const [budget, setBudget] = useState('$8k — $15k')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brief, setBrief] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleScope = (scope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ GET AN ESTIMATE ]</span>
          <h1 className="display-section">
            Contact<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Tell us what you’re building. A senior partner replies within one
            working day with next steps and a clear fixed quote.
          </p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-info-block">
                <span className="mono-label case-label">DIRECT</span>
                <a href="mailto:hello@kontra.studio" className="contact-email">
                  hello@kontra.studio
                </a>
              </div>
              <div className="contact-info-block">
                <span className="mono-label case-label">STUDIO</span>
                <p className="case-copy">
                  Rua da Boavista 84, Lisbon — Portugal
                  <br />
                  Working globally across EU &amp; US timezones.
                </p>
              </div>
              <div className="contact-info-block">
                <span className="mono-label case-label">AVAILABILITY</span>
                <p className="case-copy">Booking 2 new brand partners for Q1 2027.</p>
              </div>
            </div>

            {submitted ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="mono-label contact-success__tag">
                  [ BRIEF RECEIVED ]
                </span>
                <h2 className="contact-success__title">
                  Thank you, {name}. We’ll be in touch within 24 hours.
                </h2>
                <p className="case-copy">
                  Selected scope: {selectedScopes.join(', ') || 'General'} ·
                  Budget: {budget}
                </p>
                <ActionButton
                  onClick={() => {
                    setSubmitted(false)
                    setName('')
                    setEmail('')
                    setBrief('')
                  }}
                  variant="dark"
                >
                  SEND ANOTHER BRIEF
                </ActionButton>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <span className="mono-label case-label">WHAT DO YOU NEED?</span>
                  <div className="form-pills">
                    {SCOPES.map((scope) => (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => toggleScope(scope)}
                        className={`filter-pill mono-label ${
                          selectedScopes.includes(scope)
                            ? 'filter-pill--active'
                            : ''
                        }`}
                      >
                        {scope}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <span className="mono-label case-label">ESTIMATED BUDGET</span>
                  <div className="form-pills">
                    {BUDGETS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`filter-pill mono-label ${
                          budget === b ? 'filter-pill--active' : ''
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">YOUR NAME *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Léa Marchetti"
                    />
                  </label>

                  <label className="form-field">
                    <span className="mono-label case-label">EMAIL *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span className="mono-label case-label">PROJECT BRIEF</span>
                  <textarea
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your timeline, goals, and links..."
                  />
                </label>

                <ActionButton type="submit" variant="orange">
                  SEND ESTIMATE REQUEST
                </ActionButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
