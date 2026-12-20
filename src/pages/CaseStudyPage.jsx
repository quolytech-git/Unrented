import { copyText } from '../clipboard'
import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTools } from '../context/ToolsContext'
import { isReleased, toolName } from '../tools'
import ActionButton from '../components/ActionButton'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

export default function CaseStudyPage() {
  const { slug } = useParams()
  const { tools, toggleUpvote, ready } = useTools()
  const idx = tools.findIndex((p) => p.slug === slug)
  const project = idx >= 0 ? tools[idx] : tools[0]
  const nextProject = tools[(Math.max(0, idx) + 1) % tools.length]

  const upvoted = project?.voted
  const [copiedIdx, setCopiedIdx] = useState(null)

  if (!ready) return null
  if (!project || idx < 0) return <Link to="/work">Browse tools</Link>
  const handleUpvote = () => toggleUpvote(project.slug, !upvoted)

  const copyCommand = async (cmd, index) => {
    if (!await copyText(cmd)) return
    setCopiedIdx(index)
    setTimeout(() => setCopiedIdx(null), 1800)
  }

  const released = isReleased(project)
  const steps = project.setupSteps || []

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <div className="case-meta-top">
            <span className="eyebrow subpage-eyebrow">
              [ {released ? project.client : 'COMING SOON'} ]
            </span>
            <Link to="/work" className="mono-label case-back-link">
              ← ALL TOOLS
            </Link>
          </div>
          <h1 className="display-subsection case-title">
            {released ? project.title : toolName(project)}
            <span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">{project.summary}</p>

          <div className="work-filters">
            <button
              type="button"
              onClick={handleUpvote}
              className={`filter-pill mono-label ${
                upvoted ? 'filter-pill--active' : ''
              }`}
            >
              ▲ UPVOTE ({project.upvotes || 0})
            </button>
            <span className="filter-pill mono-label">{project.platform}</span>
            <span className="filter-pill mono-label">{project.aiMode}</span>
            {project.githubUrl && <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="filter-pill mono-label"
            >
              OPEN IN GITHUB ↗
            </a>}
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

          {!released && (
            <div className="contact-form" style={{ marginBottom: 48 }}>
              <h2 className="case-next-title">Coming soon.</h2>
              <p className="case-copy">
                {toolName(project)} is our planned alternative to {project.replacesApp}.
                You can&apos;t download it yet, and details may change before it is
                released. Upvote it to tell us you want it.
              </p>
              <div className="case-deliverables">
                {(project.deliverables || []).map((item) => (
                  <span key={item} className="filter-pill mono-label">PLANNED: {item}</span>
                ))}
              </div>
            </div>
          )}

          {released && <><div className="case-details-grid">
            <div className="case-detail-block">
              <span className="mono-label case-label">COMPARED WITH</span>
              <p className="case-copy" style={{ marginBottom: 16 }}>
                <strong>{project.replacesApp}</strong> (${project.replacesPriceMo}
                /mo) vs <strong>Unrented</strong> ($0/mo self-hosted). Save $
                {(project.replacesPriceMo || 0) * 12}/year per seat or workspace.
              </p>
              <div className="case-deliverables">
                {(project.deliverables || []).map((item) => (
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

          {/* Step-by-Step Self-Host Setup Guide */}
          <div className="setup-guide-card">
            <div className="setup-guide-header">
              <div>
                <span className="eyebrow setup-guide-eyebrow">
                  [ HOW TO SET UP &amp; SELF-HOST ]
                </span>
                <h2 className="setup-guide-title">
                  Deploy in minutes<span className="accent-dot">.</span>
                </h2>
              </div>
              <div className="setup-guide-header-right">
                <span className="mono-label setup-guide-badge">
                  {project.platform} · {project.license || project.deliverables?.find(item => /license|apache|gpl/i.test(item)) || 'See repository license'}
                </span>
                {(steps.length > 0 || project.envVars?.length > 0) && <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent('unrented:start-tool-tour'))
                  }
                  className="setup-guide-tour-btn mono-label"
                >
                  ▶ GUIDE ME STEP-BY-STEP
                </button>}
              </div>
            </div>

            <div className="setup-steps-list">
              {steps.map((step, i) => (
                <div
                  key={`${step.title}-${i}`}
                  id={`setup-step-${i}`}
                  className="setup-step-row"
                >
                  <div className="setup-step-meta">
                    <span className="mono-label setup-step-num">
                      0{i + 1}
                    </span>
                    <h3 className="setup-step-title">{step.title}</h3>
                  </div>

                  <div className="setup-terminal">
                    <code className="setup-terminal-code">{step.command}</code>
                    <button
                      type="button"
                      onClick={() => copyCommand(step.command, i)}
                      className="setup-copy-btn mono-label"
                    >
                      {copiedIdx === i ? 'COPIED ✓' : 'COPY'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {project.envVars && project.envVars.length > 0 && (
              <div className="setup-env-section">
                <span className="mono-label setup-guide-eyebrow">
                  [ REQUIRED ENVIRONMENT VARIABLES ]
                </span>
                <div className="setup-env-table">
                  {project.envVars.map((env) => (
                    <div key={env.key} className="setup-env-row">
                      <span className="mono-label setup-env-key">{env.key}</span>
                      <span className="mono-label setup-env-ex">
                        {env.example}
                      </span>
                      <span className="setup-env-note">{env.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div></>}

          <div className="case-next-bar">
            <div>
              <span className="mono-label case-label">NEXT TOOL</span>
              <h2 className="case-next-title">{isReleased(nextProject) ? nextProject.title : toolName(nextProject)}</h2>
            </div>
            <ActionButton
              to={`/work/${nextProject.slug}`}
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
