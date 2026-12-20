import { endpoint, submit } from '../api'
import { useTools } from '../context/ToolsContext'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { StarburstIcon } from '../components/Navbar'
import PrivacyNote from '../components/PrivacyNote'
import ActionButton from '../components/ActionButton'
import './Pages.css'
import './AuthPage.css'

const githubErrors = new Map([
  ['disabled', 'GitHub sign-in is not configured yet. Please use email.'],
  ['existing', 'This account already exists. Use the original sign-in method.'],
  ['limited', 'Too many requests. Try again in ten minutes.'],
  ['expired', 'GitHub sign-in expired. Please try again.'],
  ['failed', 'GitHub sign-in was cancelled or failed. Please try again.'],
])

const openIdErrors = (provider) => new Map([
  ['disabled', `${provider} sign-in is not configured yet. Please use email.`],
  ['expired', `${provider} sign-in expired. Please try again.`],
  ['cancelled', `${provider} sign-in was cancelled.`],
  ['unverified', `Please verify your email with ${provider} before signing in.`],
  ['existing', 'This email already has an account. Use the original sign-in method.'],
  ['provider', `${provider} sign-in failed. Please try again.`],
])
const googleErrors = openIdErrors('Google')
const gitlabErrors = openIdErrors('GitLab')

const PERKS = [
  { num: '01', text: 'One shared AI balance across every tool (optional).' },
  { num: '02', text: 'Track weekly active users on your open-source repos.' },
  { num: '03', text: 'Sync upvotes, saved tools, and deploy keys.' },
]

export default function AuthPage() {
  const params = new URLSearchParams(location.search)
  const authError = googleErrors.get(params.get('google_error'))
    || githubErrors.get(params.get('github_error'))
    || gitlabErrors.get(params.get('gitlab_error'))
  const [mode, setMode] = useState(location.pathname.endsWith('/signup') ? 'signup' : 'login')
  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { user: authed, setUser } = useTools()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return
    const result = await submit(mode, { email, password, name, handle })
    setPassword('')
    if (result) setUser(result.user)
  }

  return (
    <main className="subpage">
      <section className="subpage-section">
        <div className="container">
          <div className="auth-grid">
            {/* Left Editorial Dark Panel */}
            <div className="auth-panel">
              <div className="auth-panel__glow" aria-hidden="true" />
              <div className="auth-panel__top">
                <div className="auth-panel__brand">
                  <span className="auth-panel__star">
                    <StarburstIcon size={24} />
                  </span>
                  <span className="auth-panel__wordmark">Unrented®</span>
                </div>
                <span className="mono-label auth-panel__tag">
                  [ TOOLS YOU OWN, NOT RENT. ]
                </span>
              </div>

              <div className="auth-panel__mid">
                <h1 className="auth-panel__title">
                  One account<span className="accent-dot">.</span>
                  <br />
                  Every open tool<span className="accent-dot">.</span>
                </h1>
                <p className="auth-panel__sub">
                  Sign in to publish repos, track your builder ladder, or run
                  AI tools on one shared balance.
                </p>
              </div>

              <div className="auth-panel__perks">
                {PERKS.map((p) => (
                  <div key={p.num} className="auth-perk">
                    <span className="mono-label auth-perk__num">{p.num}</span>
                    <span>{p.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Auth Form */}
            {authed ? (
              <motion.div
                className="contact-success auth-card-box"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="mono-label contact-success__tag">
                  [ SIGNED IN ]
                </span>
                <h2 className="contact-success__title">
                  Welcome back{authed.name ? `, ${authed.name}` : ''}.
                </h2>
                <p className="case-copy">
                  Signed in as <strong>{authed.email}</strong>. You&apos;re ready to
                  browse free tools or publish a repo.
                </p>
                <div className="work-filters">
                  <ActionButton to="/work" variant="dark">
                    BROWSE TOOLS
                  </ActionButton>
                  <ActionButton
                    onClick={() => submit('logout').then(result => result && setUser(null))}
                    variant="cream"
                  >
                    SIGN OUT
                  </ActionButton>
                </div>
              </motion.div>
            ) : (
              <form className="contact-form auth-card-box" onSubmit={handleSubmit}>
                <div className="auth-tabs" role="tablist" aria-label="Auth mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'login'}
                    onClick={() => setMode('login')}
                    className={`filter-pill mono-label ${
                      mode === 'login' ? 'filter-pill--active' : ''
                    }`}
                  >
                    LOG IN
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'signup'}
                    onClick={() => setMode('signup')}
                    className={`filter-pill mono-label ${
                      mode === 'signup' ? 'filter-pill--active' : ''
                    }`}
                  >
                    SIGN UP
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => location.assign(endpoint + '?action=github')}
                  className="auth-github-btn mono-label"
                >
                  CONTINUE WITH GITHUB ↗
                </button>

                <button
                  type="button"
                  onClick={() => location.assign(endpoint + '?action=gitlab')}
                  className="auth-github-btn mono-label"
                >
                  CONTINUE WITH GITLAB ↗
                </button>

                <button
                  type="button"
                  onClick={() => location.assign(endpoint + '?action=google')}
                  className="auth-github-btn mono-label"
                >
                  Sign in with Google ↗
                </button>
                {authError && <p className="case-copy" role="alert">{authError}</p>}

                <PrivacyNote>
                  By creating an account you agree to our{' '}
                  <Link to="/legal#terms">Terms of Use</Link>. How we use your data:
                </PrivacyNote>
                <div className="auth-divider mono-label">OR USE EMAIL</div>

                <AnimatePresence mode="wait">
                  {mode === 'signup' && (
                    <motion.div
                      key="signup-fields"
                      className="form-row"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <label className="form-field">
                        <span className="mono-label case-label">NAME *</span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Léa Marchetti"
                        />
                      </label>
                      <label className="form-field">
                        <span className="mono-label case-label">HANDLE *</span>
                        <input
                          type="text"
                          required
                          value={handle}
                          onChange={(e) => setHandle(e.target.value)}
                          placeholder="@handle"
                        />
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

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

                <label className="form-field">
                  <span className="mono-label case-label">PASSWORD *</span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </label>

                <ActionButton type="submit" variant="orange">
                  {mode === 'login' ? 'LOG IN' : 'CREATE ACCOUNT'}
                </ActionButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
