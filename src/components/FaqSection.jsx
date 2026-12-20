import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ActionButton from './ActionButton'
import './FaqSection.css'

const FAQ_ITEMS = [
  {
    num: '01',
    question: 'Can I use the tools now?',
    answer:
      'Not yet. Our first five tools are coming soon. Sign up for alerts and we will email you when one is released.',
  },
  {
    num: '02',
    question: 'Why will these tools be free?',
    answer:
      'Unrented is the open-source part of quolytech.com. Our tools will be open source, so anyone can copy them, run them, and drop a monthly SaaS bill.',
  },
  {
    num: '03',
    question: 'Will there be a per-seat fee or catch?',
    answer:
      'No seat fees, no feature paywalls and no trial timers. You will host it on your own server or cloud, and add as many teammates as you want.',
  },
  {
    num: '04',
    question: 'What if we want QuolyTech to set it up?',
    answer:
      'You will be able to run everything yourself for free, or hire QuolyTech for setup, data migration, or custom integrations you own outright.',
  },
  {
    num: '05',
    question: 'Where will our data live?',
    answer:
      'On your own database and your own domain. The tools are designed to run without sending your records to us.',
  },
  {
    num: '06',
    question: 'Where does Unrented live?',
    answer:
      'Right here at unrented.quolytech.com, sharing the same React app, CMS pipeline, sitemap.xml, and llms.txt.',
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
              Plain answers on what Unrented is, what is coming, and when you can
              use it.
            </p>
            <ActionButton to="/contact" variant="dark">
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
