import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ActionButton from './ActionButton'
import './SavingsTickerSection.css'

const REPLACEMENT_PAIRS = [
  { paid: 'HubSpot', free: 'QuolyCRM', slug: 'quoly-crm-open-source', save: '$150/mo' },
  { paid: 'Typeform', free: 'QuolyForms', slug: 'quoly-forms-builder', save: '$59/mo' },
  { paid: 'Mixpanel', free: 'Pulse', slug: 'quoly-pulse-analytics', save: '$89/mo' },
  { paid: 'Zapier', free: 'Flow', slug: 'quoly-flow-automations', save: '$69/mo' },
  { paid: 'Notion', free: 'QuolyDocs', slug: 'quoly-docs-knowledge', save: '$18/mo' },
  { paid: 'Salesforce', free: 'QuolyCRM', slug: 'quoly-crm-open-source', save: '$165/mo' },
  { paid: 'Make', free: 'Flow', slug: 'quoly-flow-automations', save: '$49/mo' },
  { paid: 'GitBook', free: 'QuolyDocs', slug: 'quoly-docs-knowledge', save: '$24/mo' },
]

export default function SavingsTickerSection() {
  const [savedTotal, setSavedTotal] = useState(2599784.12)

  useEffect(() => {
    const interval = setInterval(() => {
      setSavedTotal((prev) => +(prev + 0.43).toFixed(2))
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="savings-wrapper">
      <div className="savings-card section-card-shell">
        <div className="savings-top">
          <div>
            <span className="eyebrow savings-eyebrow">
              [ LIVE SAVINGS ESTIMATE ]
            </span>
            <motion.div
              className="savings-counter"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              ${savedTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <span className="accent-dot"> saved</span>
            </motion.div>
            <p className="savings-methodology mono-label">
              17,959 SELF-HOSTED INSTALLS × TOP MONTHLY PLAN OF THE PAID APP REPLACED. UPDATED CONTINUOUSLY.
            </p>
          </div>

          <ActionButton to="/unrented/pricing" variant="cream">
            CALCULATE YOUR SAVINGS
          </ActionButton>
        </div>

        <div className="savings-pairs">
          {REPLACEMENT_PAIRS.map((pair) => (
            <Link
              key={`${pair.paid}-${pair.free}`}
              to={`/unrented/work/${pair.slug}`}
              className="savings-pair-pill"
            >
              <span className="savings-pair-pill__paid">{pair.paid}</span>
              <span className="savings-pair-pill__arrow" aria-hidden="true">→</span>
              <span className="savings-pair-pill__free">{pair.free}</span>
              <span className="mono-label savings-pair-pill__save">
                {pair.save}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
