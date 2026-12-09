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

const TOP_BUILDERS = [
  { handle: 'quolytech', name: 'QuolyTech Core', weeklyUsers: '4,820', delta: 'Up 370 from last 7 days', tier: 'Hit', apps: 5 },
  { handle: 'oresti', name: 'Oresti K.', weeklyUsers: '1,940', delta: 'Up 215 from last 7 days', tier: 'Breakout', apps: 3 },
  { handle: 'marchetti', name: 'Léa Marchetti', weeklyUsers: '680', delta: 'Up 94 from last 7 days', tier: 'Rising', apps: 2 },
]

export default function BuildersPage() {
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ BUILDER LADDER &amp; LEADERBOARD ]</span>
          <h1 className="display-section">
            Builders<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Publish your open-source repo on Unrented. Climb a tier when your
            weekly active users reach a mark—and earn 50% of the markup on
            shared AI usage inside your app.
          </p>
          <div style={{ marginTop: 28 }}>
            <ActionButton to="/unrented/submit" variant="orange">
              APPLY TO PUBLISH A REPO
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <span className="mono-label case-label">[ THE BUILDER LADDER ]</span>
          <div className="recognition-table-wrap" style={{ marginBottom: 64 }}>
            <div className="recognition-head mono-label">
              <span>TIER</span>
              <span>WEEKLY USERS</span>
              <span>PERKS</span>
              <span className="recognition-year-col">REVENUE SHARE</span>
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

          <span className="mono-label case-label">[ TOP BUILDERS — LAST 7 DAYS ]</span>
          <div className="blogs-grid">
            {TOP_BUILDERS.map((b) => (
              <Link
                key={b.handle}
                to={`/unrented/u/${b.handle}`}
                className="blog-card"
              >
                <div>
                  <div className="blog-card__meta mono-label" style={{ marginBottom: 14 }}>
                    <span>@{b.handle}</span>
                    <span>{b.tier.toUpperCase()}</span>
                  </div>
                  <h2 className="blog-card__title" style={{ marginBottom: 8 }}>
                    {b.name}
                  </h2>
                  <p className="blog-card__excerpt">
                    {b.weeklyUsers} weekly users · {b.delta}
                  </p>
                </div>
                <div className="blog-card__footer">
                  <span className="mono-label">{b.apps} OPEN TOOLS</span>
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
