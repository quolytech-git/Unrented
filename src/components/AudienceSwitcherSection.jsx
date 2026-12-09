import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import ActionButton from './ActionButton'
import { useTools } from '../context/ToolsContext'
import './AudienceSwitcherSection.css'

const BUILDERS = [
  {
    handle: 'quolytech',
    name: 'QuolyTech Core',
    tier: 'HIT · 2.5K+',
    weeklyUsers: '4,820 weekly users',
    delta: 'Up 370 from last 7 days',
  },
  {
    handle: 'oresti',
    name: 'Oresti K.',
    tier: 'BREAKOUT · 1K+',
    weeklyUsers: '1,940 weekly users',
    delta: 'Up 215 from last 7 days',
  },
  {
    handle: 'marchetti',
    name: 'Léa Marchetti',
    tier: 'RISING · 100+',
    weeklyUsers: '680 weekly users',
    delta: 'Up 94 from last 7 days',
  },
]

export default function AudienceSwitcherSection() {
  const [mode, setMode] = useState('users')
  const { tools } = useTools()

  return (
    <section className="audience-section">
      <div className="container">
        <div className="audience-header">
          <div>
            <span className="eyebrow audience-eyebrow">
              [ BUILT FOR USERS &amp; BUILDERS ]
            </span>
            <h2 className="display-subsection">
              {mode === 'users' ? 'Most installed this week' : 'Publish your repo'}
              <span className="accent-dot">.</span>
            </h2>
          </div>

          <div className="audience-toggle" role="tablist" aria-label="Audience mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'users'}
              onClick={() => setMode('users')}
              className={`filter-pill mono-label ${
                mode === 'users' ? 'filter-pill--active' : ''
              }`}
            >
              I USE TOOLS
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'builders'}
              onClick={() => setMode('builders')}
              className={`filter-pill mono-label ${
                mode === 'builders' ? 'filter-pill--active' : ''
              }`}
            >
              I BUILD TOOLS
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'users' ? (
            <motion.div
              key="users"
              className="audience-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {tools.slice(0, 3).map((tool) => (
                <Link
                  key={tool.slug}
                  to={`/unrented/work/${tool.slug}`}
                  className="audience-card"
                >
                  <div className="audience-card__meta mono-label">
                    <span>{tool.approvalPct}% APPROVAL</span>
                    <span>SAVE ${tool.replacesPriceMo}/MO</span>
                  </div>
                  <h3 className="audience-card__title">{tool.title}</h3>
                  <p className="audience-card__desc">{tool.summary}</p>
                  <div className="audience-card__footer mono-label">
                    <span>{tool.installs7d.toLocaleString()} INSTALLS (7D)</span>
                    <span className="accent-dot">OPEN ↗</span>
                  </div>
                </Link>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="builders"
              className="audience-grid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {BUILDERS.map((b) => (
                <Link
                  key={b.handle}
                  to={`/unrented/u/${b.handle}`}
                  className="audience-card"
                >
                  <div className="audience-card__meta mono-label">
                    <span>@{b.handle}</span>
                    <span>{b.tier}</span>
                  </div>
                  <h3 className="audience-card__title">{b.name}</h3>
                  <p className="audience-card__desc">
                    {b.weeklyUsers} · {b.delta}
                  </p>
                  <div className="audience-card__footer mono-label">
                    <span>50/50 AI SPLIT</span>
                    <span className="accent-dot">PROFILE ↗</span>
                  </div>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="audience-cta-row">
          <ActionButton
            to={mode === 'users' ? '/unrented/work' : '/unrented/submit'}
            variant="dark"
          >
            {mode === 'users' ? 'BROWSE ALL FREE TOOLS' : 'APPLY TO PUBLISH A REPO'}
          </ActionButton>
        </div>
      </div>
    </section>
  )
}
