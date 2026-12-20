import { motion } from 'framer-motion'
import './StudioMethod.css'

const METHOD_STEPS = [
  {
    num: '01',
    title: '1. Spot the rent',
    description:
      'List every SaaS app charging you per seat every month just to hold your own data.',
    duration: 'DAY 1',
    theme: 'wave-orange',
  },
  {
    num: '02',
    title: '2. Pick the replacement',
    description:
      'Choose the free Unrented alternative. QuolyCRM, QuolyForms, Pulse, Flow and QuolyDocs are coming soon.',
    duration: 'DAY 2',
    theme: 'wave-obsidian',
  },
  {
    num: '03',
    title: '3. Run it yourself',
    description:
      'Copy the repo and run it on a server you already pay for.',
    duration: 'DAY 3',
    theme: 'wave-silver',
  },
  {
    num: '04',
    title: '4. Move your data',
    description:
      'Export your CSVs, point your webhooks, and cancel the old monthly subscription.',
    duration: '1 — 2 DAYS',
    theme: 'wave-ember',
  },
  {
    num: '05',
    title: '5. Own it forever',
    description:
      'No surprise price hikes, no feature paywalls, and full source code your devs can change.',
    duration: 'FOREVER',
    theme: 'wave-chrome',
  },
]

function MethodCardsTrack({ suffix = '' }) {
  return (
    <div className="method-group">
      {METHOD_STEPS.map((step) => (
        <article
          key={`${step.num}${suffix}`}
          className={`method-card method-card--${step.theme}`}
        >
          <div className="method-card__wave" aria-hidden="true" />
          <div className="method-card__top">
            <span className="mono-label method-card__duration">
              {step.duration}
            </span>
            <span className="mono-label method-card__num">{step.num}</span>
          </div>

          <div className="method-card__bottom">
            <h3 className="method-card__title">{step.title}</h3>
            <p className="method-card__desc">{step.description}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

export default function StudioMethod() {
  return (
    <section className="method-section">
      <div className="container">
        <div className="method-header">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow method-eyebrow">[ DROP A PAID APP ]</span>
            <h2 className="display-section">
              How you&apos;ll switch<span className="accent-dot">.</span>
            </h2>
          </motion.div>

          <p className="method-subtitle">
            Five steps from rented SaaS bills to tools you own, once our tools are released.
          </p>
        </div>
      </div>

      <div className="method-viewport">
        <div className="method-rail">
          <MethodCardsTrack />
          <MethodCardsTrack suffix="-clone" />
        </div>
      </div>

      <div className="container">
        <div className="method-drag-hint mono-label">
          HOVER TO PAUSE · CONTINUOUS FLOW
        </div>
      </div>
    </section>
  )
}
