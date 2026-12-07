import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './RecognitionSection.css'

const RECOGNITION_ROWS = [
  {
    project: 'QuolyCRM',
    recognition: 'MIT License — Self-Hosted CRM',
    category: 'CRM',
    year: '2026',
    slug: 'quoly-crm-open-source',
    image:
      'https://framerusercontent.com/images/YzHMRPeTPF888EdRDBsmrm5WfI.png?width=600&height=1200',
  },
  {
    project: 'QuolyForms',
    recognition: 'MIT License — Intake & Webhooks',
    category: 'Forms',
    year: '2026',
    slug: 'quoly-forms-builder',
    image:
      'https://framerusercontent.com/images/9f01floGXlUaoAMH13xgrx94Zk.png?width=810&height=1200',
  },
  {
    project: 'Pulse Analytics',
    recognition: 'MIT License — Cookie-Free Telemetry',
    category: 'Analytics',
    year: '2025',
    slug: 'quoly-pulse-analytics',
    image:
      'https://framerusercontent.com/images/rL8ynNHB8Gky168aERB2dw6vDw.png?width=904&height=1200',
  },
  {
    project: 'Flow Runner',
    recognition: 'MIT License — Event Workflows',
    category: 'Automation',
    year: '2025',
    slug: 'quoly-flow-automations',
    image:
      'https://framerusercontent.com/images/D72AieMUE2d0OQ15rl4YleGb9E.jpg?width=1600&height=1205',
  },
  {
    project: 'QuolyDocs',
    recognition: 'MIT License — Wiki & llms.txt',
    category: 'Docs',
    year: '2025',
    slug: 'quoly-docs-knowledge',
    image:
      'https://framerusercontent.com/images/yUhrSDrqgiqK9WbgJ4EVuBq3Mk.png?width=1200&height=800',
  },
]

export default function RecognitionSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <section className="recognition-section">
      <div className="container">
        <div className="recognition-header">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow recognition-eyebrow">
              [ OPEN-SOURCE REPOSITORY ]
            </span>
            <h2 className="display-subsection">
              Every tool, inspectable<span className="accent-dot">.</span>
            </h2>
          </motion.div>

          <span className="mono-label recognition-note">
            TOOLS YOU OWN, NOT RENT.
          </span>
        </div>

        <div
          className="recognition-table-wrap"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="recognition-head mono-label">
            <span>PROJECT</span>
            <span>RECOGNITION</span>
            <span>CATEGORY</span>
            <span className="recognition-year-col">YEAR</span>
          </div>

          <div className="recognition-rows">
            {RECOGNITION_ROWS.map((row, index) => (
              <Link
                key={row.project}
                to={`/unrented/work/${row.slug}`}
                className="recognition-row"
                onMouseEnter={() => setHoveredIndex(index)}
              >
                <span className="recognition-project">
                  <span className="recognition-project__slot">
                    <span className="recognition-project__primary">
                      {row.project}
                    </span>
                    <span
                      className="recognition-project__clone"
                      aria-hidden="true"
                    >
                      {row.project}
                    </span>
                  </span>
                </span>
                <span className="recognition-cell">{row.recognition}</span>
                <span className="recognition-cell">{row.category}</span>
                <span className="recognition-cell recognition-year-col mono-label">
                  {row.year}
                </span>
              </Link>
            ))}
          </div>

          {/* Floating Tilted Hover Preview */}
          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                className="recognition-float"
                style={{
                  left: pointer.x,
                  top: pointer.y,
                }}
                initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 0.88, rotate: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
              >
                <img
                  src={RECOGNITION_ROWS[hoveredIndex].image}
                  alt=""
                  className="recognition-float__img"
                />
                <span className="recognition-float__pill mono-label">
                  VIEW PROJECT ↗
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
