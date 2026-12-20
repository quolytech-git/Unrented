import { submit } from '../api'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PrivacyNote from './PrivacyNote'
import ActionButton from './ActionButton'
import './SubscribePopup.css'

const TOPICS = ['ALL RELEASES', 'CRM & FORMS', 'DEV & AI']

export default function SubscribePopup() {
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState('ALL RELEASES')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem('unrented_sub_dismissed')
    if (dismissed) return
    const timer = setTimeout(() => setOpen(true), 3600)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setOpen(false)
    localStorage.setItem('unrented_sub_dismissed', '1')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    if (!await submit('subscribe', { email, topic })) return
    setSubscribed(true)
    localStorage.setItem('unrented_sub_dismissed', '1')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          className="sub-popup"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Subscribe for new tool notifications"
        >
          <div className="sub-popup__top">
            <div className="sub-popup__eyebrow mono-label">
              <span className="sub-popup__dot" aria-hidden="true" />
              <span>[ NEW TOOL ALERTS ]</span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="sub-popup__close mono-label"
              aria-label="Close notification popup"
            >
              ×
            </button>
          </div>

          {subscribed ? (
            <div className="sub-popup__success">
              <h3 className="sub-popup__title">
                You&apos;re on the list<span className="accent-dot">.</span>
              </h3>
              <p className="sub-popup__desc">
                We&apos;ll ping <strong>{email}</strong> whenever a new free{' '}
                {topic.toLowerCase()} tool ships. No spam, ever.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="sub-popup__pill sub-popup__pill--active mono-label"
              >
                DONE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="sub-popup__form">
              <h3 className="sub-popup__title">
                Get notified when we drop a new free tool
                <span className="accent-dot">.</span>
              </h3>
              <p className="sub-popup__desc">
                Zero newsletters. One short ping when a new open-source
                replacement ships.
              </p>

              <div className="sub-popup__pills">
                {TOPICS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`sub-popup__pill mono-label ${
                      topic === item ? 'sub-popup__pill--active' : ''
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="sub-popup__input"
                aria-label="Email address for notifications"
              />

              <PrivacyNote>We email you only about new tools. Unsubscribe anytime.</PrivacyNote>
              <ActionButton type="submit" variant="orange" className="sub-popup__btn">
                NOTIFY ME
              </ActionButton>
            </form>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
