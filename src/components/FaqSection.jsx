import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ActionButton from './ActionButton'
import './FaqSection.css'

const FAQ_ITEMS = [
  {
    num: '01',
    question: 'What is Unrented?',
    answer:
      'Unrented is the open-source part of quolytech.com. It holds QuolyTech’s free, open-source tools—built on the principle: Tools you own, not rent.',
  },
  {
    num: '02',
    question: 'Are the tools really free to self-host?',
    answer:
      'Yes. Every tool in the Unrented catalog is open-source under permissive licensing with zero per-seat fees or recurring SaaS renewals.',
  },
  {
    num: '03',
    question: 'Can QuolyTech set it up on our servers?',
    answer:
      'Yes. While all code is free to deploy yourself, QuolyTech offers fixed-scope managed setup, SaaS data migration, and custom extensions.',
  },
  {
    num: '04',
    question: 'Do we keep 100% ownership of our data?',
    answer:
      'Always. Your database, backups, custom domains, and API keys live on your own infrastructure—never behind a vendor paywall.',
  },
  {
    num: '05',
    question: 'Where does Unrented live?',
    answer:
      'Unrented is a dedicated section of quolytech.com under quolytech.com/unrented/, sharing the same React app, CMS pipeline, sitemap, and llms.txt.',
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
              Need answers<span className="accent-dot">?</span>
            </h2>
            <p className="faq-desc">
              Everything you need to know about Unrented by QuolyTech. Tools you
              own, not rent.
            </p>
            <ActionButton to="/unrented/contact" variant="dark">
              ASK A QUESTION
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
