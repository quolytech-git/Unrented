import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ActionButton from './ActionButton'
import './FaqSection.css'

const FAQ_ITEMS = [
  {
    num: '01',
    question: 'Why are these tools free?',
    answer:
      'Unrented is the open-source part of quolytech.com. Every tool here is MIT-licensed so anyone can clone it, run it, and drop a monthly SaaS bill—Tools you own, not rent.',
  },
  {
    num: '02',
    question: 'Is there a per-seat fee or catch?',
    answer:
      'Zero seat fees, zero feature paywalls, zero trial timers. You host it on your own server or cloud, and add as many teammates as you want.',
  },
  {
    num: '03',
    question: 'What if we want QuolyTech to set it up?',
    answer:
      'You can deploy everything yourself for free, or hire QuolyTech for a one-time setup, clean SaaS data migration, or custom integrations you own outright.',
  },
  {
    num: '04',
    question: 'Where does our data live?',
    answer:
      'On your own database and your own domain. We never touch your records, meter your usage, or hold your exports hostage.',
  },
  {
    num: '05',
    question: 'Where does Unrented live?',
    answer:
      'Right here at quolytech.com/unrented/, sharing the same React app, CMS pipeline, sitemap.xml, and llms.txt.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section className="faq-section">
      <div className="container">
        <div className="faq-grid">
          <motion.div
            className="faq-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow faq-eyebrow">[ FAQ&apos;S ]</span>
            <h2 className="display-subsection faq-title">
              Got questions<span className="accent-dot">?</span>
            </h2>
            <p className="faq-desc">
              Plain answers on how Unrented works, what it replaces, and why
              you never have to rent these tools.
            </p>
            <ActionButton to="/unrented/contact" variant="dark">
              DROP A PAID APP
            </ActionButton>
          </motion.div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.num} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => toggleIndex(idx)}
                    aria-expanded={isOpen}
                  >
                    <div className="faq-trigger__left">
                      <span className="mono-label faq-num">{item.num}</span>
                      <span className="faq-question">{item.question}</span>
                    </div>

                    <span
                      className={`faq-icon-box ${
                        isOpen ? 'faq-icon-box--active' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <span className="faq-plus">
                        <span className="faq-plus__bar faq-plus__bar--h" />
                        <span className="faq-plus__bar faq-plus__bar--v" />
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-answer-wrap"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="faq-answer">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
