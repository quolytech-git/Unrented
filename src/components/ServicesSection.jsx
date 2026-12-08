import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ActionButton from './ActionButton'
import { SERVICES } from '../data/services'
import './ServicesSection.css'

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = SERVICES[activeIndex]

  return (
    <section className="services-wrapper">
      <div className="services-card section-card-shell">
        <div className="services-header">
          <span className="eyebrow services-eyebrow">[ HOW IT WORKS ]</span>
          <h2 className="display-section">
            Own your stack<span className="accent-dot-dark">.</span>
          </h2>
        </div>

        <div className="services-body">
          {/* Left: Tab List */}
          <div className="services-tabs" role="tablist" aria-label="Services">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`services-tab ${isActive ? 'services-tab--active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="servicesActiveDash"
                      className="services-tab__dash"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    >
                      —{' '}
                    </motion.span>
                  )}
                  <span>{service.title}</span>
                </button>
              )
            })}
          </div>

          {/* Center: Preview Image */}
          <div className="services-preview">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="services-preview__frame"
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.02, y: -8 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src={active.image}
                  alt={active.title}
                  className="services-preview__img"
                />
                <div className="services-preview__shade" aria-hidden="true" />
                <span className="services-preview__badge mono-label">
                  {active.badge}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Details */}
          <div className="services-details">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="services-details__content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="services-details__desc">{active.description}</p>

                <div className="services-tags">
                  {active.tags.map((tag) => (
                    <span key={tag} className="services-tag mono-label">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="services-details__footer">
              <span className="mono-label services-price">{active.price}</span>
              <ActionButton to="/unrented/services" variant="dark">
                EXPLORE
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
