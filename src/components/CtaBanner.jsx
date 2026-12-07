import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ActionButton from './ActionButton'
import { StarburstIcon } from './Navbar'
import './CtaBanner.css'

export default function CtaBanner() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.05 })

  return (
    <section className="cta-banner">
      <div className="container">
        <div ref={ref} className="cta-banner__inner">
          <motion.div
            className="cta-banner__badge"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <StarburstIcon size={28} />
          </motion.div>

          <motion.span
            className="eyebrow cta-banner__eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            [ GOT A BRIEF? ]
          </motion.span>

          <h2 className="display-cta cta-banner__title">
            <span className="cta-banner__mask">
              <motion.span
                className="cta-banner__line"
                initial={{ y: '105%', opacity: 0 }}
                animate={
                  inView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }
                }
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              >
                LET&apos;S CUT THE
              </motion.span>
            </span>
            <span className="cta-banner__mask">
              <motion.span
                className="cta-banner__line accent-dot"
                initial={{ y: '105%', opacity: 0 }}
                animate={
                  inView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                NOISE.
              </motion.span>
            </span>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            <ActionButton to="/contact" variant="dark">
              GET A CUSTOM QUOTE
            </ActionButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
