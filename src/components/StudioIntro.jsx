import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ActionButton from './ActionButton'
import './StudioIntro.css'

const INTRO_TEXT =
  'Tools you own, not rent. Every month SaaS vendors bill you again for software you already paid for ten times over. Unrented is where QuolyTech ships free, open-source replacements you actually own.'

function RevealWord({ word, range, progress }) {
  const color = useTransform(progress, range, ['#b5aea4', '#0b0b0b'])
  return (
    <motion.span className="studio-intro__word" style={{ color }}>
      {word}{' '}
    </motion.span>
  )
}

export default function StudioIntro() {
  const containerRef = useRef(null)
  const words = INTRO_TEXT.split(' ')

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.82', 'end 0.42'],
  })

  return (
    <section ref={containerRef} className="studio-intro">
      <div className="container">
        <div className="studio-intro__grid">
          <motion.div
            className="studio-intro__left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow studio-intro__eyebrow">
              [ STOP PAYING RENT ]
            </span>
            <h2 className="display-section">
              Unrented<span className="accent-dot">.</span>
            </h2>
          </motion.div>

          <div className="studio-intro__right">
            <p className="studio-intro__copy">
              {words.map((word, idx) => {
                const start = idx / words.length
                const end = Math.min(1, start + 1.6 / words.length)
                return (
                  <RevealWord
                    key={`${word}-${idx}`}
                    word={word}
                    range={[start, end]}
                    progress={scrollYProgress}
                  />
                )
              })}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <ActionButton to="/unrented/contact" variant="orange">
                DROP A PAID APP
              </ActionButton>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
