import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { api, submit } from '../api'
import { isReleased, toolName } from '../tools'
import ActionButton from '../components/ActionButton'
import { useTools } from '../context/ToolsContext'
import './Pages.css'
import './AccountPage.css'

const STATUS = { pending: 'In review', approved: 'Published', rejected: 'Not accepted' }

const SOON = [
  ['Shared AI balance', 'One balance for every AI-enabled tool, with your usage in one place.'],
  ['Project stats', 'Weekly users and upvotes for the projects you publish.'],
  ['Saved tools', 'Keep a list of tools to install later, on every device.'],
  ['Account settings', 'Change your name, handle and password here.'],
]

export default function AccountPage() {
  const { user, setUser, tools, ready } = useTools()
  const [submissions, setSubmissions] = useState(null)
  const [error, setError] = useState('')
  const userId = user?.id

  useEffect(() => {
    if (!userId) return
    let current = true
    api('account')
      .then(result => { if (current) setSubmissions(result.submissions) })
      .catch(problem => { if (current) setError(problem.message) })
    return () => { current = false }
  }, [userId])

  if (user === undefined) return <main className="subpage" />
  if (!user) return <Navigate to="/login" replace />

  const upvoted = tools.filter(tool => tool.voted)

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ MY ACCOUNT ]</span>
          <h1 className="display-section">
            Hi, {user.name}<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">@{user.handle} · {user.email}</p>
          <div className="work-filters">
            <ActionButton to="/submit" variant="orange">SUBMIT A PROJECT</ActionButton>
            <ActionButton to="/work" variant="dark">BROWSE TOOLS</ActionButton>
            <ActionButton
              onClick={() => submit('logout').then(result => result && setUser(null))}
              variant="cream"
            >
              SIGN OUT
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container account-grid">
          <div className="account-card">
            <h2>Your projects</h2>
            {error && <p className="case-copy" role="alert">{error}</p>}
            {submissions?.length === 0 && (
              <p className="case-copy">
                Nothing here yet. Projects you submit while logged in appear here
                with their review status.
              </p>
            )}
            <ul>
              {submissions?.map(item => (
                <li key={item.id}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>
                      Replaces {item.replacesApp} · {new Date(item.time * 1000).toLocaleDateString()}
                    </span>
                  </div>
                  <span className={`account-status account-status--${item.status}`}>
                    {STATUS[item.status]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="account-card">
            <h2>Tools you upvoted</h2>
            {ready && upvoted.length === 0 && (
              <p className="case-copy">You haven&apos;t upvoted any tools yet.</p>
            )}
            <ul>
              {upvoted.map(tool => (
                <li key={tool.slug}>
                  <div>
                    <Link to={`/work/${tool.slug}`}>{toolName(tool)}</Link>
                    <span>{isReleased(tool) ? 'Replaces' : 'Coming soon · Alternative to'} {tool.replacesApp}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="account-card account-card--wide">
            <h2>Coming soon</h2>
            <p className="case-copy">We&apos;re still building these. They aren&apos;t available yet.</p>
            <ul className="account-soon">
              {SOON.map(([title, text]) => (
                <li key={title}>
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
