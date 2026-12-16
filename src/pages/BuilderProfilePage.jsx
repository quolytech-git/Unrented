import { useParams, Link } from 'react-router-dom'
import { useTools } from '../context/ToolsContext'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

const MILESTONES = ['First app', '10', '100', '1K', '2.5K', '10K', '100K']

export default function BuilderProfilePage() {
  const { handle } = useParams()
  const { tools: catalog, builders } = useTools()
  const displayHandle = handle || 'quolytech'

  const builder = builders.find(b => b.handle.toLowerCase() === displayHandle.toLowerCase())
  const tools = catalog.filter(t => (t.builder || 'quolytech').toLowerCase() === displayHandle.toLowerCase())
  const weekly = builder?.weeklyUsers || 0

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <div className="case-meta-top">
            <span className="eyebrow subpage-eyebrow">
              [ {builder?.verified ? 'VERIFIED BY UNRENTED' : 'UNVERIFIED'} · @{displayHandle.toUpperCase()} ]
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
            {weekly.toLocaleString()} weekly users across {tools.length} open-source tools.
          </p>

          <div className="work-filters" aria-label="Builder milestones">
            {MILESTONES.map((m, idx) => (
              <span
                key={m}
                className={`filter-pill mono-label ${
                  (idx === 0 ? tools.length > 0 : weekly >= [0, 10, 100, 1000, 2500, 10000, 100000][idx]) ? 'filter-pill--active' : ''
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
