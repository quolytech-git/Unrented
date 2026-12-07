import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

const FILTERS = ['ALL', 'CRM', 'FORMS', 'ANALYTICS', 'AUTOMATION']

export default function WorkPage() {
  const [filter, setFilter] = useState('ALL')

  const filtered =
    filter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(filter))

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ OPEN-SOURCE CATALOG — 2025/26 ]</span>
          <h1 className="display-section">
            Tools<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Tools you own, not rent. Free, open-source software built by
            QuolyTech to replace recurring SaaS subscriptions.
          </p>

          <div className="work-filters" role="group" aria-label="Filter projects">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`filter-pill mono-label ${
                  filter === item ? 'filter-pill--active' : ''
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="work-archive-grid">
            {filtered.map((project, index) => (
              <motion.article
                key={project.slug}
                className="work-card work-archive-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link to={`/unrented/work/${project.slug}`} className="work-card__link">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="work-card__img"
                  />
                  <div className="work-card__gradient" aria-hidden="true" />
                  <div className="work-card__top">
                    <span className="work-pill work-pill--dark">
                      {project.category}
                    </span>
                    <span className="work-pill work-pill--cream">
                      {project.year}
                    </span>
                  </div>
                  <div className="work-card__bottom">
                    <span className="mono-label work-card__client">
                      {project.client}
                    </span>
                    <h2 className="work-card__title">{project.title}</h2>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
