import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ActionButton from './ActionButton'
import './FaqSection.css'

const FAQ_ITEMS = [
  {
    num: '01',
    question: 'What services does Kontra provide?',
    answer:
      'Brand strategy, visual identity, web design and development in Framer, and motion systems. Hire us for one discipline or the full journey.',
  },
  {
    num: '02',
    question: 'How long does a brand identity take?',
    answer:
      'Most identity projects run six to eight weeks from kick-off to final toolkit. Strategy-only sprints take two to three weeks.',
  },
  {
    num: '03',
    question: 'What does a project cost?',
    answer:
      'Identity projects start from $6,500. After a short intro call we send a fixed quote with clear deliverables, so there are no surprise invoices.',
  },
  {
    num: '04',
    question: 'Do you work with early-stage startups?',
    answer:
      'Yes. Our lean Launch package for pre-seed and seed teams covers naming support, a core identity and launch assets.',
  },
  {
    num: '05',
    question: 'Can we edit the website ourselves?',
    answer:
      'Absolutely. We build in Framer with a tidy CMS, so your team can update pages, projects and articles without touching code.',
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
              Everything you need to know about working with Kontra. Still
              curious? A real human replies within one working day.
            </p>
            <ActionButton to="/contact" variant="dark">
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
