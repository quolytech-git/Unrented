import { motion, useMotionValue, useSpring } from 'framer-motion'
import ActionButton from './ActionButton'
import './Hero.css'

const HERO_LINES = ['DROP THE', 'MONTHLY', 'RENT']

export default function Hero() {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const pointerOpacity = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 })
  const smoothOpacity = useSpring(pointerOpacity, { stiffness: 150, damping: 28 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerX.set(e.clientX - rect.left)
    pointerY.set(e.clientY - rect.top)
    pointerOpacity.set(0.55)
  }

  const handleMouseLeave = () => {
    pointerOpacity.set(0)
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
        onMouseLeave={handleMouseLeave}
      >
        {/* GPU-Composited Fluid Mesh & Grain Background */}
        <div className="hero-mesh" aria-hidden="true">
          <motion.div
            className="hero-pointer-glow"
            style={{
              x: smoothX,
              y: smoothY,
              opacity: smoothOpacity,
            }}
          />
          <motion.div
            className="hero-blob hero-blob--one"
            animate={{
              x: ['-4%', '5%', '-4%'],
              y: ['-3%', '4%', '-3%'],
              scale: [1, 1.06, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="hero-blob hero-blob--two"
            animate={{
              x: ['4%', '-6%', '4%'],
              y: ['5%', '-4%', '5%'],
              scale: [1.04, 0.96, 1.04],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="hero-blob hero-blob--three"
            animate={{
              x: ['-3%', '4%', '-3%'],
              y: ['3%', '-5%', '3%'],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="hero-grain" />
        </div>

        <div className="hero-inner">
          <div className="hero-top">
            <div className="hero-left">
              <motion.span
                className="eyebrow hero-eyebrow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                [ TOOLS YOU OWN, NOT RENT. ]
              </motion.span>

              <h1 className="hero-title">
                {HERO_LINES.map((line, index) => (
                  <span key={line} className="hero-title__mask">
                    <motion.span
                      className="hero-title__line"
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.06 + index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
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
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hero-desc">
                Other companies charge a monthly fee for every app. Unrented
                gives you free, open-source tools you self-host once and own
                outright—zero seat taxes, zero lock-in.
              </p>
              <ActionButton to="/unrented/work" variant="dark">
                BROWSE FREE TOOLS
              </ActionButton>
            </motion.div>
          </div>

          <motion.div
            className="hero-meta-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mono-label">FREE &amp; OPEN SOURCE</span>
            <span className="mono-label">NO SEAT FEES</span>
            <span className="mono-label">SELF-HOSTED</span>
            <span className="mono-label">QUOLYTECH.COM</span>
            <button
              type="button"
              onClick={scrollToExplore}
              className="mono-label hero-scroll-btn"
            >
              (SCROLL TO EXPLORE{' '}
              <motion.span
                className="hero-scroll-arrow"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                ↓
              </motion.span>
              )
            </button>
          </motion.div>
        </div>

        <motion.div
          className="hero-wordmark-wrap"
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-wordmark" aria-hidden="true">
            Unrented<sup className="hero-wordmark__reg">®</sup>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
