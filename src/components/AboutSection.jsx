import { useState } from 'react'
import { motion } from 'framer-motion'
import { StarburstIcon } from './Navbar'
import './AboutSection.css'

const STATS = [
  { value: '100', suffix: '%', label: 'OPEN-SOURCE CODE' },
  { value: '0', suffix: '$', label: 'MONTHLY SEAT TAX' },
  { value: '5', suffix: '', label: 'TOOLS PLANNED' },
]

export default function AboutSection() {
  const [flipped, setFlipped] = useState(false)

  return (
    <section className="about-wrapper">
      <div className="about-card section-card-shell">
        <div className="about-header">
          <div>
            <span className="eyebrow about-eyebrow">[ ABOUT UNRENTED ]</span>
            <h2 className="display-subsection about-title">
              Tools you own<span className="accent-dot">,</span> not rent
              <span className="accent-dot">.</span>
            </h2>
          </div>
          <span className="mono-label about-est">
            UNRENTED.QUOLYTECH.COM
          </span>
        </div>

        <div className="about-bento">
          {/* Left Card: Stats */}
          <motion.div
            className="about-bento-card about-stats"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="about-stat-row">
                <div className="about-stat-num">
                  {stat.value}
                  <span className="accent-dot">{stat.suffix}</span>
                </div>
                <span className="mono-label about-stat-label">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Center Card: Click-to-Flip Polaroid */}
          <motion.div
            className="about-bento-card about-polaroid-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="polaroid-scene"
              onClick={() => setFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setFlipped((prev) => !prev)
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label="Flip card to read our note"
            >
              <motion.div
                className="polaroid-inner"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Front */}
                <div className="polaroid-face polaroid-front">
                  <div className="polaroid-photo-wrap">
                    <StarburstIcon size={120} />
                  </div>
                  <div className="polaroid-caption">QuolyTech Open Source</div>
                </div>

                {/* Back */}
                <div className="polaroid-face polaroid-back">
                  <span className="mono-label polaroid-back__tag">
                    [ UNRENTED MANIFESTO ]
                  </span>
                  <p className="polaroid-back__note">
                    Tools you own, not rent. Other companies charge a monthly
                    fee for every single app your team uses. Unrented is where
                    QuolyTech is building free, open-source replacements you can
                    run on your own server and keep forever.
                  </p>
                  <span className="polaroid-back__sig">— QuolyTech Team</span>
                </div>
              </motion.div>
            </div>

            <span className="mono-label about-flip-hint">
              [ {flipped ? 'CLICK TO FLIP BACK' : 'CLICK ON THE CARD'} ]
            </span>
          </motion.div>

          {/* Right Card: Studio Bio */}
          <motion.div
            className="about-bento-card about-bio"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-bio__top">
              <h3 className="about-bio__heading">Part of QuolyTech.com</h3>
              <div className="about-availability">
                <span className="about-availability__dot" aria-hidden="true" />
                <span className="mono-label">
                  COMING SOON
                </span>
              </div>
              <p className="about-bio__copy">
                Unrented will hold QuolyTech&apos;s free, open-source tools:
                software you run on your own server, without paying monthly rent
                for something your team should already own.
              </p>
            </div>

            <div className="about-bio__footer">
              <div className="about-bio__name">QuolyTech</div>
              <div className="mono-label about-bio__role">
                OPEN-SOURCE DIVISION
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
