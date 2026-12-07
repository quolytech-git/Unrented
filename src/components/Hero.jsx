import { useState } from 'react'
import { motion } from 'framer-motion'
import ActionButton from './ActionButton'
import './Hero.css'

const HERO_LINES = ['BRANDS THAT', 'REFUSE TO', 'BLEND IN']

export default function Hero() {
  const [cursor, setCursor] = useState({ x: 50, y: 40, active: false })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setCursor({ x, y, active: true })
  }

  const scrollToExplore = () => {
    const el = document.getElementById('trusted-logos')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero-wrapper">
      <div
        className="hero-card section-card-shell"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      >
        {/* Animated Fluid Mesh & Grain Background */}
        <div className="hero-mesh" aria-hidden="true">
          <div
            className="hero-pointer-glow"
            style={{
              left: `${cursor.x}%`,
              top: `${cursor.y}%`,
              opacity: cursor.active ? 0.55 : 0,
            }}
          />
          <motion.div
            className="hero-blob hero-blob--one"
            animate={{
              x: ['-6%', '8%', '-4%'],
              y: ['-4%', '6%', '-4%'],
              scale: [1, 1.12, 0.96, 1],
              rotate: [0, 14, -8, 0],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="hero-blob hero-blob--two"
            animate={{
              x: ['6%', '-10%', '4%'],
              y: ['8%', '-6%', '8%'],
              scale: [1.05, 0.92, 1.1, 1.05],
              rotate: [0, -18, 10, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="hero-blob hero-blob--three"
            animate={{
              x: ['-4%', '5%', '-4%'],
              y: ['4%', '-8%', '4%'],
              scale: [0.95, 1.1, 0.95],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="hero-grain" />
        </div>

        <div className="hero-inner">
          <div className="hero-top">
            <div className="hero-left">
              <motion.span
                className="eyebrow hero-eyebrow"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                [ INDEPENDENT BRAND &amp; MOTION STUDIO ]
              </motion.span>

              <h1 className="hero-title">
                {HERO_LINES.map((line, index) => (
                  <span key={line} className="hero-title__mask">
                    <motion.span
                      className="hero-title__line"
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.05 + index * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {line}
                      {index === HERO_LINES.length - 1 && (
                        <span className="accent-dot">.</span>
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            <motion.div
              className="hero-right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="hero-desc">
                Kontra builds motion-driven brand systems, uniting strategy,
                identity, web and motion into one evolving brand.
              </p>
              <ActionButton to="/work" variant="dark">
                VIEW PROJECTS
              </ActionButton>
            </motion.div>
          </div>

          <motion.div
            className="hero-meta-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="mono-label">STRATEGY</span>
            <span className="mono-label">IDENTITY</span>
            <span className="mono-label">WEB &amp; MOTION</span>
            <span className="mono-label">LISBON, PT</span>
            <button
              type="button"
              onClick={scrollToExplore}
              className="mono-label hero-scroll-btn"
            >
              (SCROLL TO EXPLORE{' '}
              <motion.span
                className="hero-scroll-arrow"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                ↓
              </motion.span>
              )
            </button>
          </motion.div>
        </div>

        <motion.div
          className="hero-wordmark-wrap"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-wordmark" aria-hidden="true">
            Kontra<sup className="hero-wordmark__reg">®</sup>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
