import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StarburstIcon } from './Navbar'
import './LoadingScreen.css'

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const start = performance.now()
    const duration = 1150

    let frameId
    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // Ease out cubic for a snappy editorial counter
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setVisible(false), 180)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-overlay"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="loader-glow" />

          <div className="loader-top mono-label">
            <span>[ QUOLYTECH.COM/UNRENTED/ ]</span>
            <span>TOOLS YOU OWN, NOT RENT.</span>
          </div>

          <div className="loader-center">
            <motion.div
              className="loader-starburst"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            >
              <StarburstIcon size={42} />
            </motion.div>

            <motion.div
              className="loader-wordmark"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              Unrented<sup className="loader-reg">®</sup>
            </motion.div>
          </div>

          <div className="loader-bottom">
            <div className="loader-meta mono-label">
              <span>LOADING OPEN TOOLS</span>
              <span>{String(progress).padStart(3, '0')}%</span>
            </div>
            <div className="loader-track">
              <div
                className="loader-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
