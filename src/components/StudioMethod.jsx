import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './StudioMethod.css'

const METHOD_STEPS = [
  {
    num: '01',
    title: '1. Discover',
    description:
      'Workshops, interviews and an honest audit. We map the market and find the tension your brand can own.',
    duration: '1 — 2 WEEKS',
    theme: 'wave-orange',
  },
  {
    num: '02',
    title: '2. Research & Strategy',
    description:
      'Positioning, naming direction and a brand platform distilled into one idea the team can repeat.',
    duration: '2 — 3 WEEKS',
    theme: 'wave-obsidian',
  },
  {
    num: '03',
    title: '3. Design',
    description:
      'Two bold routes, one chosen and pushed hard: logo, type, colour, motion and the system that binds them.',
    duration: '3 — 6 WEEKS',
    theme: 'wave-silver',
  },
  {
    num: '04',
    title: '4. Build & Test',
    description:
      'We craft the site and assets, then test everything on real screens, real shelves and real people.',
    duration: '6 — 7 WEEKS',
    theme: 'wave-ember',
  },
  {
    num: '05',
    title: '5. Launch & Support',
    description:
      'Guidelines, toolkit and launch assets, plus support so the brand keeps growing after day one.',
    duration: '8 WEEKS +',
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
            <span className="eyebrow method-eyebrow">[ OUR PROCESS ]</span>
            <h2 className="display-section">
              Studio Method<span className="accent-dot">.</span>
            </h2>
          </motion.div>

          <p className="method-subtitle">
            Five clear stages, one senior team. You always know what happens
            next and why.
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
