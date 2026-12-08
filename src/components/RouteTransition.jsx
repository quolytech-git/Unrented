import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { StarburstIcon } from './Navbar'
import './RouteTransition.css'

function getRouteLabel(pathname) {
  if (pathname === '/' || pathname === '/unrented' || pathname === '/unrented/') {
    return 'HOME'
  }
  const clean = pathname.replace(/^\/unrented\/?/, '').replace(/^\//, '')
  const segment = clean.split('/')[0] || 'HOME'
  return segment.toUpperCase()
}

export default function RouteTransition() {
  const { pathname } = useLocation()
  const isFirstRender = useRef(true)
  const [transitioning, setTransitioning] = useState(false)
  const [label, setLabel] = useState('HOME')

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    setLabel(getRouteLabel(pathname))
    setTransitioning(true)
    const timer = setTimeout(() => setTransitioning(false), 520)
    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <AnimatePresence>
      {transitioning && (
        <motion.div
          className="route-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            className="route-loader__bar"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.div
            className="route-loader__pill"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.7 }}
          >
            <span className="route-loader__icon">
              <StarburstIcon size={16} />
            </span>
            <span className="mono-label route-loader__text">
              LOADING / {label}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
