import { motion } from 'framer-motion'
import ActionButton from './ActionButton'
import { StarburstIcon } from './Navbar'
import './CtaBanner.css'

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-banner__inner">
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
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            [ GOT A BRIEF? ]
          </motion.span>

          <h2 className="display-cta cta-banner__title">
            <span className="cta-banner__mask">
              <motion.span
                className="cta-banner__line"
                initial={{ y: '105%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              >
                LET&apos;S CUT THE
              </motion.span>
            </span>
            <span className="cta-banner__mask">
              <motion.span
                className="cta-banner__line accent-dot"
                initial={{ y: '105%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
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
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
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
