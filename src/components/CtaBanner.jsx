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
        <motion.div
          ref={ref}
          className="cta-banner__inner"
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={
            inView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 24, scale: 0.985 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cta-banner__badge" aria-hidden="true">
            <StarburstIcon size={28} />
          </div>

          <span className="eyebrow cta-banner__eyebrow">[ TOOLS YOU OWN, NOT RENT. ]</span>

          <h2 className="display-cta cta-banner__title">
            CANCEL THE
            <br />
            <span className="accent-dot">SUBSCRIPTIONS.</span>
          </h2>

          <ActionButton to="/unrented/contact" variant="dark">
            DROP A PAID APP
          </ActionButton>
        </motion.div>
      </div>
    </section>
  )
}
