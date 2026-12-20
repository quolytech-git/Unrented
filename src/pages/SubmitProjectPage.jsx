import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTools } from '../context/ToolsContext'
import PrivacyNote from '../components/PrivacyNote'
import ActionButton from '../components/ActionButton'
import unrentedReelPosterImg from '../assets/unrented-reel-poster.jpg'
import './Pages.css'
import './SubmitProjectPage.css'

const CATEGORIES = ['CRM', 'FORMS', 'ANALYTICS', 'AUTOMATION', 'DOCS', 'DEV & AI']
const AI_OPTIONS = [
  { filter: 'none', label: 'No AI needed' },
  { filter: 'local', label: 'AI: local or BYO key' },
  { filter: 'api', label: 'AI: BYO key / llms.txt' },
]
const LICENSES = ['MIT License', 'Apache-2.0', 'GPL-3.0']

const ACCEPTANCE_RULES = [
  { num: '01', text: 'Open-source repository under MIT, Apache-2.0, or GPL-3.0.' },
  { num: '02', text: 'Free to self-host with zero per-seat fees or locked exports.' },
  { num: '03', text: 'Clear setup commands (Docker Compose or Git + Node).' },
  { num: '04', text: 'Clean code with zero malware, adware, or hidden telemetry.' },
]

function parseSteps(raw) {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const parts = line.split('::')
      if (parts.length >= 2) {
        return { title: parts[0].trim(), command: parts.slice(1).join('::').trim() }
      }
      return { title: `Step 0${i + 1}`, command: line }
    })
}

export default function SubmitProjectPage() {
  const { addSubmission, pendingCount } = useTools()

  const [builderName, setBuilderName] = useState('')
  const [handle, setHandle] = useState('')
  const [title, setTitle] = useState('')
  const [replacesApp, setReplacesApp] = useState('')
  const [replacesPriceMo, setReplacesPriceMo] = useState(49)
  const [githubUrl, setGithubUrl] = useState('')
  const [category, setCategory] = useState('DEV & AI')
  const [aiOption, setAiOption] = useState(AI_OPTIONS[0])
  const [license, setLicense] = useState('MIT License')
  const [platform, setPlatform] = useState('Docker / Web')
  const [summary, setSummary] = useState('')
  const [customSetup, setSetupRaw] = useState(null)
  const repo = githubUrl.trim().replace(/\/$/, '')
  const setupRaw = customSetup ?? (repo ? 'Clone repository :: git clone ' + repo : '')
  const [submittedId, setSubmittedId] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !githubUrl.trim() || !summary.trim()) return

    const cleanHandle = handle.trim().startsWith('@')
      ? handle.trim()
      : `@${handle.trim() || 'builder'}`

    const result = await addSubmission({
      title: title.trim(),
      replacesApp: replacesApp.trim() || 'Paid SaaS',
      replacesPriceMo: Number(replacesPriceMo) || 0,
      category: `${category}, SELF-HOSTED`,
      aiMode: aiOption.label,
      aiFilter: aiOption.filter,
      platform: platform.trim() || 'Docker / Web',
      license,
      githubUrl: githubUrl.trim(),
      submittedBy: cleanHandle,
      builderName: builderName.trim() || cleanHandle,
      status: 'PENDING REVIEW',
      summary: summary.trim(),
      setupSteps: parseSteps(setupRaw),
    })

    if (result) setSubmittedId(result.id)
  }

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">
            [ BUILDER APPLICATION — PUBLISH A REPO ]
          </span>
          <h1 className="display-section">
            Submit your tool<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Write your project pitch and apply to get listed on Unrented. Once
            approved in our CMS, your tool goes live on the catalog and earns
            50% of shared AI usage.
          </p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="submit-grid">
            {/* Left: Builder Application Form */}
            {submittedId ? (
              <motion.div
                className="contact-success"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="mono-label contact-success__tag">
                  [ APPLICATION RECEIVED — {submittedId.toUpperCase()} ]
                </span>
                <h2 className="contact-success__title">
                  Your project is in the review queue.
                </h2>
                <p className="case-copy">
                  <strong>{title}</strong> has been added to the
                  submissions queue ({pendingCount} pending). Maintainers
                  verify the repo and setup steps before publishing it live.
                </p>
                <div className="work-filters">
                  <ActionButton to="/work" variant="orange">
                    BROWSE TOOLS
                  </ActionButton>
                  <ActionButton
                    onClick={() => {
                      setSubmittedId(null)
                      setTitle('')
                      setReplacesApp('')
                      setGithubUrl('')
                      setSetupRaw(null)
                      setSummary('')
                    }}
                    variant="dark"
                  >
                    SUBMIT ANOTHER
                  </ActionButton>
                </div>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">YOUR NAME *</span>
                    <input
                      type="text"
                      required
                      value={builderName}
                      onChange={(e) => setBuilderName(e.target.value)}
                      placeholder="Léa Marchetti"
                    />
                  </label>
                  <label className="form-field">
                    <span className="mono-label case-label">
                      BUILDER HANDLE *
                    </span>
                    <input
                      type="text"
                      required
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="@marchetti"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">
                      PROJECT / TOOL TITLE *
                    </span>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. QuolyMail replaces Mailchimp"
                    />
                  </label>
                  <label className="form-field">
                    <span className="mono-label case-label">
                      REPLACES PAID APP *
                    </span>
                    <input
                      type="text"
                      required
                      value={replacesApp}
                      onChange={(e) => setReplacesApp(e.target.value)}
                      placeholder="e.g. Mailchimp"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">
                      GITHUB REPOSITORY URL *
                    </span>
                    <input
                      type="url"
                      required
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/your-org/your-tool"
                    />
                  </label>
                  <label className="form-field">
                    <span className="mono-label case-label">
                      PAID PLAN SAVED ($/MO)
                    </span>
                    <input
                      type="number"
                      min="0"
                      value={replacesPriceMo}
                      onChange={(e) => setReplacesPriceMo(e.target.value)}
                    />
                  </label>
                </div>

                <div className="form-group">
                  <span className="mono-label case-label">CATEGORY</span>
                  <div className="form-pills">
                    {CATEGORIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        className={`filter-pill mono-label ${
                          category === c ? 'filter-pill--active' : ''
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <span className="mono-label case-label">AI REQUIREMENT</span>
                  <div className="form-pills">
                    {AI_OPTIONS.map((opt) => (
                      <button
                        key={opt.filter}
                        type="button"
                        onClick={() => setAiOption(opt)}
                        className={`filter-pill mono-label ${
                          aiOption.filter === opt.filter
                            ? 'filter-pill--active'
                            : ''
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">PLATFORM</span>
                    <input
                      type="text"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      placeholder="Docker / Web"
                    />
                  </label>

                  <div className="form-group">
                    <span className="mono-label case-label">LICENSE</span>
                    <div className="form-pills">
                      {LICENSES.map((lic) => (
                        <button
                          key={lic}
                          type="button"
                          onClick={() => setLicense(lic)}
                          className={`filter-pill mono-label ${
                            license === lic ? 'filter-pill--active' : ''
                          }`}
                        >
                          {lic}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="form-field">
                  <span className="mono-label case-label">
                    SHORT PITCH &amp; WHY DROP THE PAID APP *
                  </span>
                  <textarea
                    rows={3}
                    required
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Explain what your tool does, how it replaces the paid SaaS, and why teams should own it..."
                  />
                </label>

                <label className="form-field">
                  <span className="mono-label case-label">
                    SELF-HOST SETUP STEPS (TITLE :: COMMAND PER LINE)
                  </span>
                  <textarea
                    rows={3}
                    value={setupRaw}
                    onChange={(e) => setSetupRaw(e.target.value)}
                  />
                </label>

                <PrivacyNote>If approved, these details are published on this website.</PrivacyNote>
                <ActionButton type="submit" variant="orange">
                  APPLY TO PUBLISH
                </ActionButton>
              </form>
            )}

            {/* Right: Live Listing Preview + Acceptance Rules */}
            <aside className="submit-sidebar">
              <div>
                <span className="mono-label case-label">
                  [ LIVE LISTING PREVIEW ]
                </span>
                <div className="work-card submit-preview-card">
                  <div className="work-card__link">
                    <img
                      src={unrentedReelPosterImg}
                      alt=""
                      className="work-card__img"
                    />
                    <div className="work-card__gradient" aria-hidden="true" />
                    <div className="work-card__top">
                      <span className="work-pill work-pill--dark">
                        {category} · {aiOption.label}
                      </span>
                      <span className="work-pill work-pill--cream">
                        SAVE ${Number(replacesPriceMo) || 0}/MO
                      </span>
                    </div>
                    <div className="work-card__bottom">
                      <span className="mono-label work-card__client">
                        BY {handle || '@builder'} · REPLACES{' '}
                        {replacesApp || 'PAID SAAS'}
                      </span>
                      <h3 className="work-card__title">
                        {title || 'Your Tool replaces Paid App'}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>

              <div className="submit-rules-card">
                <span className="mono-label submit-rules-tag">
                  [ ACCEPTANCE CHECKLIST ]
                </span>
                <h2 className="submit-rules-title">
                  What gets accepted<span className="accent-dot">.</span>
                </h2>
                <div className="submit-rules-list">
                  {ACCEPTANCE_RULES.map((rule) => (
                    <div key={rule.num} className="submit-rule-row">
                      <span className="mono-label submit-rule-num">
                        {rule.num}
                      </span>
                      <span>{rule.text}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/builders"
                  className="mono-label submit-rules-link"
                >
                  VIEW BUILDER LADDER &amp; PAYOUTS ↗
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
