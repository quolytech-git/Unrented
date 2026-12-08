import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import ActionButton from '../components/ActionButton'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const idx = PROJECTS.findIndex((p) => p.slug === slug)
  const project = idx >= 0 ? PROJECTS[idx] : PROJECTS[0]
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length]

  const [upvoted, setUpvoted] = useState(false)
  const voteCount = project.upvotes + (upvoted ? 1 : 0)

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <div className="case-meta-top">
            <span className="eyebrow subpage-eyebrow">
              [ {project.client} — {project.approvalPct}% APPROVAL ·{' '}
              {project.installs7d.toLocaleString()} INSTALLS ]
            </span>
            <Link to="/unrented/work" className="mono-label case-back-link">
              ← ALL TOOLS
            </Link>
          </div>
          <h1 className="display-subsection case-title">
            {project.title}
            <span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">{project.summary}</p>

          <div className="work-filters">
            <button
              type="button"
              onClick={() => setUpvoted((prev) => !prev)}
              className={`filter-pill mono-label ${
                upvoted ? 'filter-pill--active' : ''
              }`}
            >
              ▲ UPVOTE ({voteCount})
            </button>
            <span className="filter-pill mono-label">
              {project.platform}
            </span>
            <span className="filter-pill mono-label">{project.aiMode}</span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="filter-pill mono-label"
            >
              OPEN IN GITHUB ↗
            </a>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <motion.div
            className="case-hero-media"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={project.image} alt={project.title} />
          </motion.div>

          <div className="case-details-grid">
            <div className="case-detail-block">
              <span className="mono-label case-label">COMPARED WITH</span>
              <p className="case-copy" style={{ marginBottom: 16 }}>
                <strong>{project.replacesApp}</strong> (${project.replacesPriceMo}
                /mo) vs <strong>Unrented</strong> ($0/mo self-hosted). Save $
                {project.replacesPriceMo * 12}/year per seat or workspace.
              </p>
              <div className="case-deliverables">
                {project.deliverables.map((item) => (
                  <span key={item} className="filter-pill mono-label">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="case-detail-block">
              <span className="mono-label case-label">WHY DROP THE PAID APP</span>
              <p className="case-copy">{project.challenge}</p>
            </div>

            <div className="case-detail-block">
              <span className="mono-label case-label">WHAT YOU OWN</span>
              <p className="case-copy">{project.outcome}</p>
            </div>
          </div>

          <div className="case-next-bar">
            <div>
              <span className="mono-label case-label">NEXT FREE TOOL</span>
              <h2 className="case-next-title">{nextProject.title}</h2>
            </div>
            <ActionButton
              to={`/unrented/work/${nextProject.slug}`}
              variant="dark"
            >
              VIEW TOOL
            </ActionButton>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
