import { motion } from 'framer-motion'
import ActionButton from './ActionButton'
import './CtaBanner.css'

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="container">
        <motion.div
          className="cta-banner__inner"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow cta-banner__eyebrow">[ GOT A BRIEF? ]</span>

          <h2 className="display-cta cta-banner__title">
            LET&apos;S CUT THE
            <br />
            <span className="accent-dot">NOISE.</span>
          </h2>

          <ActionButton to="/contact" variant="dark">
            GET A CUSTOM QUOTE
          </ActionButton>
        </motion.div>
      </div>
    </section>
  )
}
