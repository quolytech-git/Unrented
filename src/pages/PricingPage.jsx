import { useState } from 'react'
import { motion } from 'framer-motion'
import ActionButton from '../components/ActionButton'
import CtaBanner from '../components/CtaBanner'
import { useTools } from '../context/ToolsContext'
import './Pages.css'

const PLANS = [
  {
    name: 'Self-Hosted',
    price: '$0 / MO',
    badge: '01 — FREE FOREVER',
    desc: 'Clone any Unrented MIT repo, boot Docker on your own server, and add unlimited teammates.',
    features: ['ALL 5+ OPEN TOOLS', 'UNLIMITED SEATS', 'FULL SOURCE CODE'],
  },
  {
    name: 'Shared Balance',
    price: '$8 / MO',
    badge: '02 — OPTIONAL AI',
    desc: 'Coming soon. One $8 balance works across every AI-enabled Unrented tool. No API keys or vendor accounts needed.',
    features: ['~800 BALANCED USES', '50/50 DEV SPLIT', 'CANCEL ANYTIME'],
  },
  {
    name: 'Pro Balance',
    price: '$20 / MO',
    badge: '03 — HEAVY TEAMS',
    desc: 'Coming soon. For teams running daily workflows, summaries, and automation jobs across all tools.',
    features: ['~2,000 BALANCED USES', 'PRIORITY JOBS', 'NO SEAT TAX'],
  },
]

export default function PricingPage() {
  const { tools } = useTools()
  const [seats, setSeats] = useState(5)
  const saasCost = tools.reduce((acc, p) => acc + (p.replacesPriceMo || 0), 0) * Math.max(1, Math.round(seats / 3))

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ PRICING &amp; SAVINGS ]</span>
          <h1 className="display-section">
            Pricing<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            The apps are free. Host them yourself for $0, or soon, run AI
            across every tool on one shared balance—instead of paying $22.99/mo
            per app.
          </p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <p className="case-copy" style={{ marginBottom: 24 }}>
            The paid AI plans aren&apos;t set up yet. They&apos;re coming soon, and you
            can&apos;t buy one today. Hosting the tools yourself is free right now.
          </p>
          <div className="blogs-grid" style={{ marginBottom: 48 }}>
            {PLANS.map((plan) => (
              <motion.article
                key={plan.name}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div>
                  <div className="blog-card__meta mono-label" style={{ marginBottom: 14 }}>
                    <span>{plan.badge}</span>
                    <span>{plan.price}</span>
                  </div>
                  <h2 className="blog-card__title" style={{ marginBottom: 12 }}>
                    {plan.name}
                  </h2>
                  <p className="blog-card__excerpt">{plan.desc}</p>
                </div>
                <div className="case-deliverables">
                  {plan.features.map((f) => (
                    <span key={f} className="filter-pill mono-label">
                      {f}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <div className="contact-form">
            <span className="mono-label case-label">
              [ WHAT A MONTH OF RENTED SAAS COSTS ]
            </span>
            <h2 className="case-next-title">
              Your team ({seats} people):{' '}
              <span className="accent-dot">${saasCost}/mo saved</span> by
              owning your stack.
            </h2>
            <p className="case-copy">
              Median rented app costs $22.99/mo per seat. Unrented replaces
              HubSpot, Typeform, Mixpanel, Zapier, and Notion with $0
              self-hosted open-source tools.
            </p>
            <div className="form-pills">
              {[1, 5, 10, 25, 50].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setSeats(n)}
                  className={`filter-pill mono-label ${
                    seats === n ? 'filter-pill--active' : ''
                  }`}
                >
                  {n} {n === 1 ? 'PERSON' : 'PEOPLE'}
                </button>
              ))}
            </div>
            <div>
              <ActionButton to="/work" variant="dark">
                BROWSE FREE TOOLS
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
