import { submit } from '../api'
import { useTools } from '../context/ToolsContext'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { StarburstIcon } from '../components/Navbar'
import ProviderButtons from '../components/ProviderButtons'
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
  { num: '01', text: 'Submit your open-source projects and follow their review.' },
  { num: '02', text: 'Upvote the tools you want to see first.' },
  { num: '03', text: 'Coming soon: saved tools, project stats and a shared AI balance.' },
]

export default function AuthPage() {
  const params = new URLSearchParams(location.search)
  const authError = googleErrors.get(params.get('google_error'))
    || githubErrors.get(params.get('github_error'))
    || gitlabErrors.get(params.get('gitlab_error'))
  // Fixed per page, so the form does not change while the page animates out.
  const [signup] = useState(location.pathname.endsWith('/signup'))
  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { user, setUser } = useTools()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return
    const result = await submit(signup ? 'signup' : 'login', { email, password, name, handle })
    setPassword('')
    if (result) setUser(result.user)
  }

  if (user) return <Navigate to="/account" replace />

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
                  <span className="auth-panel__wordmark">Unrented</span>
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
                  Sign in to submit projects, follow their review and upvote
                  tools.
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
            <form className="contact-form auth-card-box" onSubmit={handleSubmit}>
              <h2 className="auth-heading">{signup ? 'Create your account' : 'Log in'}</h2>

              <ProviderButtons />
              {authError && <p className="case-copy" role="alert">{authError}</p>}

              <PrivacyNote>
                By creating an account you agree to our{' '}
                <Link to="/legal#terms">Terms of Use</Link>. How we use your data:
              </PrivacyNote>
              <div className="auth-divider mono-label">OR USE EMAIL</div>

              {signup && (
                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">NAME *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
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
                </div>
              )}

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
                {signup ? 'CREATE ACCOUNT' : 'LOG IN'}
              </ActionButton>

              <p className="auth-switch">
                {signup ? 'Already have an account?' : 'New to Unrented?'}{' '}
                <Link to={signup ? '/login' : '/signup'}>
                  {signup ? 'Log in' : 'Create an account'}
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
