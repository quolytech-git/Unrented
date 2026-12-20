import ActionButton from '../components/ActionButton'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

const PLANNED = [
  { title: 'AI models', text: 'One API for chat and embeddings, in formats your existing code already understands.' },
  { title: 'Your own keys', text: 'Bring your own provider key, or run local models on your own machine.' },
  { title: 'Shared balance', text: 'Let people run your tool on one shared balance, with their usage in one place.' },
]

export default function DevelopersPage() {
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ DEVELOPERS &amp; API ]</span>
          <h1 className="display-section">
            Developers<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            The Unrented API is coming soon. It isn&apos;t available yet, and the
            plans below may change. You can already submit an open-source
            project.
          </p>
          <div className="work-filters">
            <ActionButton to="/submit" variant="dark">
              SUBMIT A PROJECT
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="blogs-grid">
            {PLANNED.map((item) => (
              <article key={item.title} className="blog-card">
                <div>
                  <h2 className="blog-card__title" style={{ marginBottom: 12 }}>{item.title}</h2>
                  <p className="blog-card__excerpt">{item.text}</p>
                </div>
                <div className="blog-card__footer">
                  <span>Coming soon</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
