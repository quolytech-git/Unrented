import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTools } from '../context/ToolsContext'
import { isReleased, toolName } from '../tools'
import CtaBanner from '../components/CtaBanner'
import unrentedCrmImg from '../assets/unrented-crm.jpg'
import './Pages.css'

const FILTERS = ['ALL', 'CRM', 'FORMS', 'ANALYTICS', 'AUTOMATION', 'DOCS']
const AI_FILTERS = [
  { id: 'all', label: 'ANY AI' },
  { id: 'none', label: 'NO AI NEEDED' },
  { id: 'local', label: 'LOCAL / BYO KEY' },
  { id: 'api', label: 'API / LLMS.TXT' },
]

export default function WorkPage() {
  const { tools } = useTools()
  const [filter, setFilter] = useState('ALL')
  const [aiFilter, setAiFilter] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = tools.filter((p) => {
    const matchesCat = filter === 'ALL' || p.category.includes(filter)
    const matchesAi = aiFilter === 'all' || p.aiFilter === aiFilter
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.replacesApp.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q)
    return matchesCat && matchesAi && matchesQuery
  })

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">
            [ FREE ALTERNATIVES ]
          </span>
          <h1 className="display-section">
            Tools<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Free, open-source alternatives to apps you rent every month. Tools
            marked coming soon can&apos;t be downloaded yet.
          </p>

          <div className="work-filters" role="group" aria-label="Filter tools">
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

          <div
            className="work-filters"
            role="group"
            aria-label="Filter by AI mode"
          >
            {AI_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAiFilter(item.id)}
                className={`filter-pill mono-label ${
                  aiFilter === item.id ? 'filter-pill--active' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="form-field" style={{ maxWidth: 420, marginTop: 20 }}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search free tools or paid apps (e.g. HubSpot, Zapier)..."
              aria-label="Search free tools"
            />
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          {filtered.length === 0 ? (
            <p className="case-copy">
              No tools match that filter yet. Try clearing your search or
              switching AI mode.
            </p>
          ) : (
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
                  <Link
                    to={`/work/${project.slug}`}
                    className="work-card__link"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="work-card__img"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = unrentedCrmImg
                      }}
                    />
                    <div className="work-card__gradient" aria-hidden="true" />
                    <div className="work-card__top">
                      <span className="work-pill work-pill--dark">
                        {project.category} · {project.aiMode}
                      </span>
                      <span className="work-pill work-pill--cream">
                        {isReleased(project) ? `SAVE $${project.replacesPriceMo}/MO` : 'COMING SOON'}
                      </span>
                    </div>
                    <div className="work-card__bottom">
                      <span className="mono-label work-card__client">
                        {isReleased(project)
                          ? `${project.upvotes} UPVOTES`
                          : `ALTERNATIVE TO ${project.replacesApp}`}
                      </span>
                      <h2 className="work-card__title">{isReleased(project) ? project.title : toolName(project)}</h2>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
