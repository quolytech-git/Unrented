import { useState } from 'react'
import { motion } from 'framer-motion'
import './AboutSection.css'

const STATS = [
  { value: '12', suffix: '+', label: 'YEARS OF PRACTICE' },
  { value: '140', suffix: '+', label: 'BRANDS LAUNCHED' },
  { value: '86', suffix: '%', label: 'RETURN CLIENTS' },
]

export default function AboutSection() {
  const [flipped, setFlipped] = useState(false)

  return (
    <section className="about-wrapper">
      <div className="about-card section-card-shell">
        <div className="about-header">
          <div>
            <span className="eyebrow about-eyebrow">[ ABOUT US ]</span>
            <h2 className="display-subsection about-title">
              Small team<span className="accent-dot">.</span> Big footprint
              <span className="accent-dot">.</span>
            </h2>
          </div>
          <span className="mono-label about-est">
            EST. 2014 — LISBON / REMOTE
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
              aria-label="Flip founder card to read note"
            >
              <motion.div
                className="polaroid-inner"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Front */}
                <div className="polaroid-face polaroid-front">
                  <div className="polaroid-photo-wrap">
                    <img
                      src="https://framerusercontent.com/images/kRNPBVSC0t5bEu7xwcPgNBTjnc.png?width=937&height=1678"
                      alt="Léa Marchetti — Founder & Creative Director"
                      className="polaroid-photo"
                      loading="lazy"
                    />
                  </div>
                  <div className="polaroid-caption">Léa Marchetti</div>
                </div>

                {/* Back */}
                <div className="polaroid-face polaroid-back">
                  <span className="mono-label polaroid-back__tag">
                    [ NOTE FROM THE FOUNDER ]
                  </span>
                  <p className="polaroid-back__note">
                    Hi there, nice to meet you ♡ I&apos;m the founder of Kontra.
                    We’re a brand design agency helping ambitious businesses build
                    brands that stand out and mean something. We turn complex
                    ideas into clear positioning, distinctive identities, and
                    cohesive brand experiences.
                  </p>
                  <span className="polaroid-back__sig">— Léa Marchetti</span>
                </div>
              </motion.div>
            </div>

            <span className="mono-label about-flip-hint">
              [ {flipped ? 'CLICK TO FLIP BACK' : 'CLICK ON THE IMAGE'} ]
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
              <h3 className="about-bio__heading">Based in Lisbon, Portugal</h3>
              <div className="about-availability">
                <span className="about-availability__dot" aria-hidden="true" />
                <span className="mono-label">
                  AVAILABLE FOR NEW WORK — Q1 2027
                </span>
              </div>
              <p className="about-bio__copy">
                We&apos;re a senior team of strategists, designers and motion
                directors. No handoffs, no juniors hidden behind a pitch deck —
                the people you meet are the people who do the work.
              </p>
            </div>

            <div className="about-bio__footer">
              <div className="about-bio__name">Léa Marchetti</div>
              <div className="mono-label about-bio__role">
                FOUNDER &amp; CREATIVE DIRECTOR
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
