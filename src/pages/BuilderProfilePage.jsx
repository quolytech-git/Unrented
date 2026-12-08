import { useParams, Link } from 'react-router-dom'
import { useTools } from '../context/ToolsContext'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

const MILESTONES = ['First app', '10', '100', '1K', '2.5K', '10K', '100K']

export default function BuilderProfilePage() {
  const { handle } = useParams()
  const { tools } = useTools()
  const displayHandle = handle || 'quolytech'

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <div className="case-meta-top">
            <span className="eyebrow subpage-eyebrow">
              [ VERIFIED BY UNRENTED · @{displayHandle.toUpperCase()} ]
            </span>
            <Link to="/unrented/builders" className="mono-label case-back-link">
              ← ALL BUILDERS
            </Link>
          </div>
          <h1 className="display-subsection">
            @{displayHandle}
            <span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            4,820 weekly users across {tools.length} open-source tools. Every
            repo is MIT-licensed and free to self-host.
          </p>

          <div className="work-filters" aria-label="Builder milestones">
            {MILESTONES.map((m, idx) => (
              <span
                key={m}
                className={`filter-pill mono-label ${
                  idx < 4 ? 'filter-pill--active' : ''
                }`}
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <span className="mono-label case-label">[ PUBLISHED OPEN TOOLS ]</span>
          <div className="services-matrix">
            {tools.map((p) => (
              <div key={p.slug} className="service-matrix-row">
                <div>
                  <span className="mono-label case-label">{p.category}</span>
                  <h2 className="service-matrix-title">{p.title}</h2>
                </div>
                <p className="case-copy">{p.summary}</p>
                <div className="service-matrix-meta">
                  <span className="mono-label">{p.installs7d.toLocaleString()} INSTALLS</span>
                  <span className="mono-label service-matrix-price">
                    {p.approvalPct}% APPROVAL
                  </span>
                </div>
                <Link to={`/unrented/work/${p.slug}`} className="filter-pill mono-label">
                  OPEN TOOL ↗
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
