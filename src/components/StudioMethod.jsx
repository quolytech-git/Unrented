import { useRef, useState } from 'react'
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
      'Choose the free Unrented alternative—QuolyCRM, QuolyForms, Pulse, Flow, or QuolyDocs.',
    duration: 'DAY 2',
    theme: 'wave-obsidian',
  },
  {
    num: '03',
    title: '3. Run it yourself',
    description:
      'Clone the MIT repo and boot it with Docker on any VPS or cloud box you already pay for.',
    duration: '10 MINS',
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

export default function StudioMethod() {
  const trackRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const dragState = useRef({ startX: 0, scrollLeft: 0 })

  const handleMouseDown = (e) => {
    const el = trackRef.current
    if (!el) return
    setDragging(true)
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    }
  }

  const handleMouseMove = (e) => {
    if (!dragging || !trackRef.current) return
    e.preventDefault()
    const x = e.pageX - trackRef.current.offsetLeft
    const walk = (x - dragState.current.startX) * 1.4
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk
  }

  const stopDragging = () => setDragging(false)

  return (
    <section className="method-section">
      <div className="container">
        <div className="method-header">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow method-eyebrow">[ DROP A PAID APP ]</span>
            <h2 className="display-section">
              How you switch<span className="accent-dot">.</span>
            </h2>
          </motion.div>

          <p className="method-subtitle">
            Five steps from rented SaaS bills to tools you own, not rent.
          </p>
        </div>
      </div>

      <div
        ref={trackRef}
        className={`method-track ${dragging ? 'method-track--dragging' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
      >
        {METHOD_STEPS.map((step, index) => (
          <motion.article
            key={step.num}
            className={`method-card method-card--${step.theme}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.65,
              delay: index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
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
          </motion.article>
        ))}
      </div>

      <div className="container">
        <div className="method-drag-hint mono-label">
          ← DRAG OR SCROLL →
        </div>
      </div>
    </section>
  )
}
