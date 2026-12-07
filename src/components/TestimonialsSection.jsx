import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './TestimonialsSection.css'

const TESTIMONIALS = [
  {
    id: '01',
    headline: 'QUIET CONFIDENCE IN EVERY DECISION.',
    quote:
      '“We arrived unsure of what we needed and left with a direction that felt obvious in hindsight. Nothing was rushed, and nothing was wasted.”',
    author: 'Ines Albarran',
    role: 'FOUNDER, HALDEN',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '02',
    headline: 'CLARITY WHERE WE HAD ONLY NOISE.',
    quote:
      '“They took a tangle of half-formed ideas and shaped it into something our whole team could rally behind within a single week.”',
    author: 'Tobias Wrenfield',
    role: 'HEAD OF BRAND, NORRA LABS',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '03',
    headline: 'PATIENT, SHARP AND GENUINELY KIND.',
    quote:
      '“Feedback was welcomed rather than tolerated. Each round came back better than we asked for, and always right on time.”',
    author: 'Nadia Okonkwo-Reyes',
    role: 'CEO, PULSE FINANCE',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '04',
    headline: 'THE CRAFT SHOWS IN THE SMALL THINGS.',
    quote:
      '“Spacing, timing, the way a page settles as it loads — the details nobody asks for are the ones our visitors keep mentioning.”',
    author: 'Rafael Montclair',
    role: 'CREATIVE DIRECTOR, ORBIT RECORDS',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '05',
    headline: 'A LAUNCH WE ARE STILL PROUD OF.',
    quote:
      '“Months later the result still feels fresh. It was a rare project where the plan, the people and the outcome all lined up.”',
    author: 'Yuki Halvorsen',
    role: 'MARKETING LEAD, EMBER ENERGY',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const item = TESTIMONIALS[active]

  return (
    <section className="testimonials-section">
      <div className="container">
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow testimonials-eyebrow">[ TESTIMONIALS ]</span>
          <h2 className="display-subsection">
            Don’t take our word for it<span className="accent-dot">*</span>
          </h2>
        </motion.div>

        <div className="testimonials-grid">
          {/* Left: Large Portrait */}
          <div className="testimonials-portrait-col">
            <div className="testimonials-portrait-frame">
              <AnimatePresence mode="wait">
                <motion.img
                  key={item.id}
                  src={item.avatar}
                  alt={item.author}
                  className="testimonials-portrait-img"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
              <div className="testimonials-counter mono-label">
                {item.id} / 0{TESTIMONIALS.length}
              </div>
            </div>
          </div>

          {/* Right: Quote & Thumbnails */}
          <div className="testimonials-content-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                className="testimonials-quote-wrap"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="mono-label testimonials-headline">
                  {item.headline}
                </span>
                <blockquote className="testimonials-quote">
                  {item.quote}
                </blockquote>
              </motion.div>
            </AnimatePresence>

            <div className="testimonials-footer">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="testimonials-author">{item.author}</div>
                  <div className="mono-label testimonials-role">
                    {item.role}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div
                className="testimonials-thumbs"
                role="tablist"
                aria-label="Client testimonials"
              >
                {TESTIMONIALS.map((t, index) => {
                  const isActive = index === active
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View testimonial from ${t.author}`}
                      onClick={() => setActive(index)}
                      className={`testimonials-thumb ${
                        isActive ? 'testimonials-thumb--active' : ''
                      }`}
                    >
                      <img src={t.avatar} alt="" />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
