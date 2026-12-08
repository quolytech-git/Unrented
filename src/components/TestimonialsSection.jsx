import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './TestimonialsSection.css'

const TESTIMONIALS = [
  {
    id: '01',
    headline: 'CANCELLED $1,400/MO IN CRM RENT.',
    quote:
      '“We moved 14 seats off HubSpot onto QuolyCRM in a weekend. Same pipeline speed, zero per-user bill, and our data sits in our own Postgres.”',
    author: 'Ines Albarran',
    role: 'FOUNDER, HALDEN',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '02',
    headline: 'NO MORE PAYING PER WEBHOOK TASK.',
    quote:
      '“Zapier was charging us more every time our product grew. Flow runs on one cheap VPS and hasn’t dropped a single job in six months.”',
    author: 'Tobias Wrenfield',
    role: 'HEAD OF OPS, NORRA LABS',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '03',
    headline: 'FORMS WITHOUT SUBMISSION CAPS.',
    quote:
      '“QuolyForms replaced a $79/month form builder on day one. Conditional logic, custom domain, and straight into our webhooks with zero limits.”',
    author: 'Nadia Okonkwo-Reyes',
    role: 'CEO, PULSE FINANCE',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '04',
    headline: 'DOCS OUR DEVS ACTUALLY OWN.',
    quote:
      '“QuolyDocs keeps our entire handbook in Git and builds llms.txt automatically. No more paying a monthly fee every time we hire someone.”',
    author: 'Rafael Montclair',
    role: 'CTO, ORBIT RECORDS',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '05',
    headline: 'LIGHTWEIGHT, FAST, AND ACTUALLY FREE.',
    quote:
      '“Pulse gave us clean funnel numbers in a 2KB script without cookie banners or vendor lock-in. Tools you own, not rent—literally.”',
    author: 'Yuki Halvorsen',
    role: 'GROWTH LEAD, EMBER ENERGY',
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
          <span className="eyebrow testimonials-eyebrow">[ TEAMS WHO SWITCHED ]</span>
          <h2 className="display-subsection">
            Subscriptions dropped<span className="accent-dot">*</span>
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
