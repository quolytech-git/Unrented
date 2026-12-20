import { submit } from '../api'
import { useState } from 'react'
import { motion } from 'framer-motion'
import PrivacyNote from '../components/PrivacyNote'
import ActionButton from '../components/ActionButton'
import './Pages.css'

const MODES = [
  { id: 'drop', label: 'DROP A PAID APP' },
  { id: 'submit', label: 'SUBMIT A REPO' },
]
const SCOPES = ['Done-For-You Setup', 'Drop a Paid App', 'Custom Builds', 'Open-Source Help']
const BUDGETS = ['Free (Self-Host)', '$1k — $3k', '$3k — $7k', '$7k+']

export default function ContactPage() {
  const [mode, setMode] = useState('drop')
  const [selectedScopes, setSelectedScopes] = useState(['Done-For-You Setup'])
  const [budget, setBudget] = useState('$1k — $3k')
  const [repoUrl, setRepoUrl] = useState('')
  const [replacesApp, setReplacesApp] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brief, setBrief] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleScope = (scope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    if (await submit('contact', { mode, selectedScopes, budget, repoUrl, replacesApp, name, email, brief })) setSubmitted(true)
  }

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ TOOLS YOU OWN, NOT RENT. ]</span>
          <h1 className="display-section">
            Contact<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Tell us which monthly SaaS bill you want to cancel—or paste a
            GitHub repo link to list an open-source replacement on Unrented.
          </p>

          <div className="work-filters" role="group" aria-label="Inquiry mode">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id)
                  setSubmitted(false)
                }}
                className={`filter-pill mono-label ${
                  mode === m.id ? 'filter-pill--active' : ''
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-info-block">
                <span className="mono-label case-label">DIRECT</span>
                <a href="mailto:quolytech@gmail.com" className="contact-email">
                  quolytech@gmail.com
                </a>
              </div>
              <div className="contact-info-block">
                <span className="mono-label case-label">HOME</span>
                <p className="case-copy">
                  unrented.quolytech.com
                  <br />
                  Tools you own, not rent.
                </p>
              </div>
              <div className="contact-info-block">
                <span className="mono-label case-label">LICENSE</span>
                <p className="case-copy">Our tools will be open source and free to host.</p>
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
                  [ {mode === 'submit' ? 'REPO QUEUED' : 'BRIEF RECEIVED'} ]
                </span>
                <h2 className="contact-success__title">
                  Thank you, {name}. We’ll reply as soon as we can.
                </h2>
                <p className="case-copy">
                  {mode === 'submit'
                    ? `Repo: ${repoUrl || 'Pending URL'} · Replaces: ${
                        replacesApp || 'Paid SaaS'
                      }`
                    : `Selected scope: ${
                        selectedScopes.join(', ') || 'General'
                      } · Budget: ${budget}`}
                </p>
                <ActionButton
                  onClick={() => {
                    setSubmitted(false)
                    setName('')
                    setEmail('')
                    setBrief('')
                    setRepoUrl('')
                    setReplacesApp('')
                  }}
                  variant="dark"
                >
                  SEND ANOTHER
                </ActionButton>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                {mode === 'submit' ? (
                  <>
                    <label className="form-field">
                      <span className="mono-label case-label">
                        GITHUB REPO URL *
                      </span>
                      <input
                        type="url"
                        required
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
                        placeholder="https://github.com/your-org/your-tool"
                      />
                    </label>

                    <label className="form-field">
                      <span className="mono-label case-label">
                        WHICH PAID APP DOES IT REPLACE? *
                      </span>
                      <input
                        type="text"
                        required
                        value={replacesApp}
                        onChange={(e) => setReplacesApp(e.target.value)}
                        placeholder="e.g. HubSpot, Typeform, Notion"
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <div className="form-group">
                      <span className="mono-label case-label">
                        WHAT DO YOU NEED?
                      </span>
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
                      <span className="mono-label case-label">
                        ESTIMATED BUDGET
                      </span>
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
                  </>
                )}

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">YOUR NAME *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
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
                  <span className="mono-label case-label">
                    {mode === 'submit' ? 'HOW IT WORKS' : 'WHICH SUBSCRIPTION ARE YOU DROPPING?'}
                  </span>
                  <textarea
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder={
                      mode === 'submit'
                        ? 'Short summary, license (MIT/Apache), and Docker/setup notes...'
                        : 'Share your current monthly SaaS stack, team size, and timeline...'
                    }
                  />
                </label>

                <PrivacyNote>
                  {mode === 'submit'
                    ? 'If approved, your project details are published on this website.'
                    : 'We use these details to answer you.'}
                </PrivacyNote>
                <ActionButton type="submit" variant="orange">
                  {mode === 'submit' ? 'SUBMIT REPO' : 'SEND REQUEST'}
                </ActionButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
