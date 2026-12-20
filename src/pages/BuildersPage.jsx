import { useTools } from '../context/ToolsContext'
import { Link } from 'react-router-dom'
import ActionButton from '../components/ActionButton'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

const LADDER_TIERS = [
  { tier: 'Rising', threshold: '100 weekly users', note: 'First milestone unlocked', reward: '50/50 AI split' },
  { tier: 'Breakout', threshold: '1,000 weekly users', note: 'Featured on Unrented catalog', reward: '50/50 AI split' },
  { tier: 'Hit', threshold: '2,500 weekly users', note: 'Verified badge + priority review', reward: '50/50 AI split' },
  { tier: 'Star', threshold: '10,000 weekly users', note: 'Dedicated sponsor slot', reward: '50/50 AI split' },
  { tier: 'Legend', threshold: '100,000 weekly users', note: 'Core ecosystem partner', reward: '50/50 AI split' },
]


export default function BuildersPage() {
  const { builders } = useTools()
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ BUILDERS ]</span>
          <h1 className="display-section">
            Builders<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Submit your open-source project to be listed on Unrented. Builder
            tiers and revenue sharing are coming soon. The plan below isn&apos;t
            active yet and may change.
          </p>
          <div style={{ marginTop: 28 }}>
            <ActionButton to="/submit" variant="orange">
              SUBMIT A PROJECT
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <span className="mono-label case-label">[ PLANNED BUILDER LADDER — COMING SOON ]</span>
          <div className="recognition-table-wrap" style={{ marginBottom: 64 }}>
            <div className="recognition-head mono-label">
              <span>TIER</span>
              <span>WEEKLY USERS</span>
              <span>PLANNED PERKS</span>
              <span className="recognition-year-col">PLANNED SHARE</span>
            </div>
            <div className="recognition-rows">
              {LADDER_TIERS.map((row) => (
                <div key={row.tier} className="recognition-row">
                  <span className="recognition-project">{row.tier}</span>
                  <span className="recognition-cell">{row.threshold}</span>
                  <span className="recognition-cell">{row.note}</span>
                  <span className="recognition-cell recognition-year-col mono-label">
                    {row.reward}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <span className="mono-label case-label">[ LISTED BUILDERS ]</span>
          <div className="blogs-grid">
            {builders.map((b) => (
              <Link
                key={b.handle}
                to={`/u/${b.handle}`}
                className="blog-card"
              >
                <div>
                  <div className="blog-card__meta mono-label" style={{ marginBottom: 14 }}>
                    <span>@{b.handle}</span>
                  </div>
                  <h2 className="blog-card__title" style={{ marginBottom: 8 }}>
                    {b.name}
                  </h2>
                  <p className="blog-card__excerpt">
                    {b.verified ? 'Verified' : 'Unverified'}
                  </p>
                </div>
                <div className="blog-card__footer">
                  <span className="mono-label">{b.apps} {b.apps === 1 ? 'TOOL' : 'TOOLS'}</span>
                  <span className="mono-label blog-read-btn">PROFILE ↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
