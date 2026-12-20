import { useParams, Link } from 'react-router-dom'
import { useTools } from '../context/ToolsContext'
import { isReleased, toolName } from '../tools'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

export default function BuilderProfilePage() {
  const { handle } = useParams()
  const { tools: catalog, builders } = useTools()
  const displayHandle = handle || 'quolytech'

  const builder = builders.find(b => b.handle.toLowerCase() === displayHandle.toLowerCase())
  const tools = catalog.filter(t => (t.builder || 'quolytech').toLowerCase() === displayHandle.toLowerCase())

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <div className="case-meta-top">
            <span className="eyebrow subpage-eyebrow">
              [ {builder?.verified ? 'VERIFIED BY UNRENTED' : 'UNVERIFIED'} · @{displayHandle.toUpperCase()} ]
            </span>
            <Link to="/builders" className="mono-label case-back-link">
              ← ALL BUILDERS
            </Link>
          </div>
          <h1 className="display-subsection">
            @{displayHandle}
            <span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            {tools.length} open-source {tools.length === 1 ? 'tool' : 'tools'} on Unrented.
          </p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <span className="mono-label case-label">[ TOOLS ]</span>
          <div className="services-matrix">
            {tools.map((p) => (
              <div key={p.slug} className="service-matrix-row">
                <div>
                  <span className="mono-label case-label">{p.category}</span>
                  <h2 className="service-matrix-title">{isReleased(p) ? p.title : toolName(p)}</h2>
                </div>
                <p className="case-copy">{p.summary}</p>
                <div className="service-matrix-meta">
                  <span className="mono-label service-matrix-price">
                    {isReleased(p) ? `${p.upvotes} UPVOTES` : 'COMING SOON'}
                  </span>
                </div>
                <Link to={`/work/${p.slug}`} className="filter-pill mono-label">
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
