import { useTools } from '../context/ToolsContext'
import { isReleased, toolName } from '../tools'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './RecognitionSection.css'


export default function RecognitionSection() {
  const { tools } = useTools()
  const rows = tools.map(tool => ({
    ...tool,
    project: toolName(tool),
    recognition: tool.replacesApp,
    category: tool.category.split(',')[0],
    year: isReleased(tool) ? 'FREE' : 'COMING SOON',
  }))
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
              [ WHAT WE&apos;RE BUILDING ]
            </span>
            <h2 className="display-subsection">
              Planned tools<span className="accent-dot">.</span>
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
            <span>TOOL</span>
            <span>ALTERNATIVE TO</span>
            <span>CATEGORY</span>
            <span className="recognition-year-col">STATUS</span>
          </div>

          <div className="recognition-rows">
            {rows.map((row, index) => (
              <Link
                key={row.slug}
                to={`/work/${row.slug}`}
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
            {rows[hoveredIndex] && (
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
                  src={rows[hoveredIndex].image}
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
