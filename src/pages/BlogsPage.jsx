import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

const POSTS = [
  {
    id: 'motion-is-not-decoration',
    tag: 'MOTION SYSTEMS',
    date: 'FEB 2026',
    readTime: '4 MIN READ',
    title: 'Motion is not decoration. It is brand grammar.',
    excerpt:
      'Why defining easing curves, rhythm, and micro-transitions alongside your logo makes every product surface feel unmistakably yours.',
    body: 'Most brand guidelines stop at static PDFs: a logo grid, two typefaces, and a palette. Yet the first place a customer meets your brand today is in motion—a page load, a button press, a transition between states. At Kontra, we treat timing and physics as core identity tokens.',
  },
  {
    id: 'why-framer-for-brand-teams',
    tag: 'WEB & DEV',
    date: 'JAN 2026',
    readTime: '5 MIN READ',
    title: 'Shipping editorial sites without locking out your team.',
    excerpt:
      'How we structure component libraries and CMS collections so marketing teams publish weekly without breaking layout tension.',
    body: 'A great launch site should never become a bottleneck two weeks after launch. By pairing strict typographic tokens with clean CMS schemas, teams can ship new case studies and essays in minutes while keeping Swiss-grid precision intact.',
  },
  {
    id: 'subtraction-in-strategy',
    tag: 'STRATEGY',
    date: 'DEC 2025',
    readTime: '3 MIN READ',
    title: 'The hardest part of positioning is deciding what to cut.',
    excerpt:
      'If your brand platform tries to please every buyer persona, it disappears into the background noise of your category.',
    body: 'Sharp positioning always feels slightly uncomfortable at first because it requires leaving vague claims behind. When a whole team can repeat the core idea in one breath, every design decision that follows becomes faster and bolder.',
  },
]

export default function BlogsPage() {
  const [selectedPost, setSelectedPost] = useState(null)

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ JOURNAL &amp; NOTES ]</span>
          <h1 className="display-section">
            Blogs<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Field notes on brand strategy, motion systems, typography, and
            shipping craft-driven web experiences.
          </p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="blogs-grid">
            {POSTS.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card__meta mono-label">
                  <span>{post.tag}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="blog-card__title">{post.title}</h2>
                <p className="blog-card__excerpt">{post.excerpt}</p>
                <div className="blog-card__footer">
                  <span className="mono-label">{post.readTime}</span>
                  <button
                    type="button"
                    className="mono-label blog-read-btn"
                    onClick={() => setSelectedPost(post)}
                  >
                    READ ARTICLE ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedPost && (
          <motion.div
            className="blog-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              className="blog-modal"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="blog-modal__top">
                <span className="mono-label">
                  {selectedPost.tag} — {selectedPost.date}
                </span>
                <button
                  type="button"
                  className="mono-label blog-modal__close"
                  onClick={() => setSelectedPost(null)}
                >
                  CLOSE ×
                </button>
              </div>
              <h2 className="blog-modal__title">{selectedPost.title}</h2>
              <p className="blog-modal__body">{selectedPost.excerpt}</p>
              <p className="blog-modal__body">{selectedPost.body}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBanner />
    </main>
  )
}
