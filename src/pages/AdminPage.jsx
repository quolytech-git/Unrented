import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTools } from '../context/ToolsContext'
import { StarburstIcon } from '../components/Navbar'
import ActionButton from '../components/ActionButton'
import unrentedCrmImg from '../assets/unrented-crm.jpg'
import unrentedReelPosterImg from '../assets/unrented-reel-poster.jpg'
import './Pages.css'
import './AdminPage.css'

const EMPTY_FORM = {
  title: '',
  slug: '',
  replacesApp: '',
  replacesPriceMo: 49,
  approvalPct: 94,
  installs7d: 120,
  category: 'OPEN SOURCE, WEB',
  aiMode: 'No AI needed',
  aiFilter: 'none',
  platform: 'Docker / Web',
  githubUrl: 'https://github.com/quolytech-git/',
  image: unrentedCrmImg,
  summary: '',
  challenge: '',
  outcome: '',
  deliverables: 'MIT License, Docker Compose, REST API',
  setupRaw:
    'Clone repository :: git clone https://github.com/quolytech-git/tool.git\nBoot container :: docker compose up -d',
  envRaw: 'DATABASE_URL :: postgresql://localhost:5432/app :: Primary database',
}

const INITIAL_SUBMISSIONS = [
  {
    id: 'sub-1',
    title: 'QuolyMail replaces Mailchimp',
    replacesApp: 'Mailchimp',
    replacesPriceMo: 75,
    githubUrl: 'https://github.com/quolytech-git/quoly-mail',
    submittedBy: '@oresti',
    status: 'PENDING REVIEW',
    summary: 'Self-hosted transactional & campaign mailer with DKIM and webhooks.',
  },
  {
    id: 'sub-2',
    title: 'QuolyCal replaces Calendly',
    replacesApp: 'Calendly',
    replacesPriceMo: 16,
    githubUrl: 'https://github.com/quolytech-git/quoly-cal',
    submittedBy: '@marchetti',
    status: 'PENDING REVIEW',
    summary: 'Open-source booking links synced with your own CalDAV or Google Calendar.',
  },
]

const INITIAL_BUILDERS = [
  { handle: 'quolytech', name: 'QuolyTech Core', tier: 'Hit (2.5K+)', weeklyUsers: 4820, verified: true, payout: '$412.80' },
  { handle: 'oresti', name: 'Oresti K.', tier: 'Breakout (1K+)', weeklyUsers: 1940, verified: true, payout: '$164.20' },
  { handle: 'marchetti', name: 'Léa Marchetti', tier: 'Rising (100+)', weeklyUsers: 680, verified: false, payout: '$48.50' },
]

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function parseSetupSteps(raw) {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const parts = line.split('::')
      if (parts.length >= 2) {
        return {
          title: parts[0].trim(),
          command: parts.slice(1).join('::').trim(),
        }
      }
      return { title: `Step 0${idx + 1}`, command: line }
    })
}

function parseEnvVars(raw) {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('::')
      return {
        key: (parts[0] || 'ENV_KEY').trim(),
        example: (parts[1] || 'value').trim(),
        note: (parts[2] || 'Configuration variable').trim(),
      }
    })
}

export default function AdminPage() {
  const { tools, addTool, updateTool, deleteTool, resetTools } = useTools()
  const [section, setSection] = useState('overview')
  const [editingSlug, setEditingSlug] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('ALL')
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS)
  const [builders, setBuilders] = useState(INITIAL_BUILDERS)
  const [activityLog, setActivityLog] = useState([
    { id: 1, time: 'JUST NOW', action: 'CMS initialized with live catalog store' },
  ])
  const [notice, setNotice] = useState('')

  const logAction = (action) => {
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })
    setActivityLog((prev) => [{ id: Date.now(), time: now, action }, ...prev.slice(0, 9)])
  }

  const totalInstalls = tools.reduce((sum, t) => sum + (t.installs7d || 0), 0)
  const totalSavedMo = tools.reduce((sum, t) => sum + (t.replacesPriceMo || 0), 0)
  const avgApproval = tools.length
    ? Math.round(tools.reduce((sum, t) => sum + (t.approvalPct || 90), 0) / tools.length)
    : 0
  const maxInstalls = Math.max(1, ...tools.map((t) => t.installs7d || 1))

  const filteredTools = tools.filter((t) => {
    const matchesCat = catFilter === 'ALL' || (t.category || '').includes(catFilter)
    const q = search.trim().toLowerCase()
    if (!q) return matchesCat
    return (
      matchesCat &&
      (t.title.toLowerCase().includes(q) ||
        (t.replacesApp || '').toLowerCase().includes(q) ||
        (t.category || '').toLowerCase().includes(q))
    )
  })

  const startCreate = () => {
    setEditingSlug(null)
    setForm(EMPTY_FORM)
    setSection('editor')
  }

  const startEdit = (tool) => {
    setEditingSlug(tool.slug)
    setForm({
      title: tool.title || '',
      slug: tool.slug || '',
      replacesApp: tool.replacesApp || '',
      replacesPriceMo: tool.replacesPriceMo || 49,
      approvalPct: tool.approvalPct || 94,
      installs7d: tool.installs7d || 120,
      category: tool.category || 'OPEN SOURCE',
      aiMode: tool.aiMode || 'No AI needed',
      aiFilter: tool.aiFilter || 'none',
      platform: tool.platform || 'Docker / Web',
      githubUrl: tool.githubUrl || '',
      image: tool.image || unrentedCrmImg,
      summary: tool.summary || '',
      challenge: tool.challenge || '',
      outcome: tool.outcome || '',
      deliverables: (tool.deliverables || []).join(', '),
      setupRaw: (tool.setupSteps || [])
        .map((s) => `${s.title} :: ${s.command}`)
        .join('\n'),
      envRaw: (tool.envVars || [])
        .map((e) => `${e.key} :: ${e.example} :: ${e.note}`)
        .join('\n'),
    })
    setSection('editor')
  }

  const duplicateTool = (tool) => {
    const copySlug = `${tool.slug}-copy-${Date.now().toString().slice(-4)}`
    addTool({
      ...tool,
      slug: copySlug,
      title: `${tool.title} (Copy)`,
      installs7d: 0,
      upvotes: 1,
    })
    logAction(`Duplicated "${tool.title}"`)
    setNotice(`Duplicated "${tool.title}".`)
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return

    const finalSlug =
      editingSlug || (form.slug.trim() ? slugify(form.slug) : slugify(form.title))

    const payload = {
      slug: finalSlug,
      title: form.title.trim(),
      client: `REPLACES $${Number(form.replacesPriceMo) || 0}/MO ${
        form.replacesApp ? form.replacesApp.toUpperCase() : 'SAAS'
      }`,
      replacesApp: form.replacesApp.trim() || 'Paid SaaS',
      replacesPriceMo: Number(form.replacesPriceMo) || 0,
      approvalPct: Math.min(100, Math.max(0, Number(form.approvalPct) || 90)),
      installs7d: Math.max(0, Number(form.installs7d) || 0),
      upvotes: editingSlug
        ? tools.find((t) => t.slug === editingSlug)?.upvotes || 12
        : 12,
      aiMode: form.aiMode,
      aiFilter: form.aiFilter,
      platform: form.platform,
      githubUrl: form.githubUrl,
      category: form.category.toUpperCase(),
      year: '2026',
      layout: 'wide-left',
      image: form.image.trim() || unrentedCrmImg,
      summary: form.summary.trim(),
      deliverables: form.deliverables
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean),
      challenge:
        form.challenge.trim() ||
        `Replacing ${form.replacesApp || 'rented SaaS'} eliminates recurring monthly seat fees and vendor lock-in.`,
      outcome:
        form.outcome.trim() ||
        `Self-hosted ${form.title} deployed on your own infrastructure with full source ownership.`,
      setupSteps: parseSetupSteps(form.setupRaw),
      envVars: parseEnvVars(form.envRaw),
    }

    if (editingSlug) {
      updateTool(editingSlug, payload)
      logAction(`Updated "${payload.title}"`)
      setNotice(`Updated "${payload.title}" across the live site.`)
    } else {
      addTool(payload)
      logAction(`Published "${payload.title}"`)
      setNotice(`Published "${payload.title}" to the live catalog.`)
    }

    setSection('catalog')
    setEditingSlug(null)
  }

  const approveSubmission = (sub) => {
    addTool({
      slug: slugify(sub.title),
      title: sub.title,
      client: `REPLACES $${sub.replacesPriceMo}/MO ${sub.replacesApp.toUpperCase()}`,
      replacesApp: sub.replacesApp,
      replacesPriceMo: sub.replacesPriceMo,
      approvalPct: 92,
      installs7d: 85,
      upvotes: 14,
      aiMode: 'No AI needed',
      aiFilter: 'none',
      platform: 'Docker / Web',
      githubUrl: sub.githubUrl,
      category: 'OPEN SOURCE, COMMUNITY',
      year: '2026',
      layout: 'wide-left',
      image: unrentedReelPosterImg,
      summary: sub.summary,
      deliverables: ['MIT License', 'Docker Compose'],
      challenge: `Replacing ${sub.replacesApp} removes per-seat SaaS rent.`,
      outcome: 'Self-hosted open-source tool verified by Unrented.',
      setupSteps: [
        { title: 'Clone repository', command: `git clone ${sub.githubUrl}.git` },
        { title: 'Start with Docker', command: 'docker compose up -d' },
      ],
      envVars: [{ key: 'PORT', example: '3000', note: 'Default service port' }],
    })
    setSubmissions((prev) => prev.filter((item) => item.id !== sub.id))
    logAction(`Approved submission "${sub.title}"`)
    setNotice(`Approved & published "${sub.title}" to live catalog.`)
  }

  const rejectSubmission = (sub) => {
    setSubmissions((prev) => prev.filter((item) => item.id !== sub.id))
    logAction(`Dismissed submission "${sub.title}"`)
    setNotice(`Dismissed "${sub.title}".`)
  }

  const toggleBuilderVerified = (handle) => {
    setBuilders((prev) =>
      prev.map((b) => (b.handle === handle ? { ...b, verified: !b.verified } : b))
    )
    logAction(`Toggled verification for @${handle}`)
  }

  const generatedSitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://quolytech.com/unrented/</loc></url>\n${tools
    .map((t) => `  <url><loc>https://quolytech.com/unrented/work/${t.slug}</loc></url>`)
    .join('\n')}\n</urlset>`

  const generatedLlms = `# Unrented by QuolyTech\n\n> Tools you own, not rent.\n\n## Live Open-Source Tools (${tools.length})\n${tools
    .map((t) => `- **${t.title}** (Replaces ${t.replacesApp}, $${t.replacesPriceMo}/mo): https://quolytech.com/unrented/work/${t.slug}`)
    .join('\n')}`

  const exportCatalogJson = () => {
    const blob = new Blob([JSON.stringify(tools, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'unrented-catalog.json'
    a.click()
    URL.revokeObjectURL(url)
    logAction('Exported unrented-catalog.json')
    setNotice('Exported unrented-catalog.json.')
  }

  const navItems = [
    { id: 'overview', label: 'Overview', count: null },
    { id: 'catalog', label: 'Tools Catalog', count: tools.length },
    { id: 'editor', label: editingSlug ? 'Edit Tool' : 'Post New Tool', count: null },
    { id: 'submissions', label: 'Submissions', count: submissions.length },
    { id: 'builders', label: 'Builders & Tiers', count: builders.length },
    { id: 'pipeline', label: 'Sitemap & llms.txt', count: null },
    { id: 'settings', label: 'CMS Settings', count: null },
  ]

  return (
    <main className="admin-shell">
      <div className="container admin-layout">
        {/* Persistent Dark Obsidian Sidebar */}
        <aside className="admin-sidebar" aria-label="Admin navigation">
          <div>
            <div className="admin-sidebar__brand">
              <span className="admin-sidebar__star">
                <StarburstIcon size={20} />
              </span>
              <div>
                <div className="admin-sidebar__name">Unrented CMS</div>
                <span className="mono-label admin-sidebar__ver">
                  ADMIN COMMAND
                </span>
              </div>
            </div>

            <nav className="admin-sidebar__nav">
              {navItems.map((item) => {
                const active = section === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      item.id === 'editor' && !editingSlug
                        ? startCreate()
                        : setSection(item.id)
                    }
                    className={`admin-nav-btn ${
                      active ? 'admin-nav-btn--active' : ''
                    }`}
                  >
                    <span className="admin-nav-btn__left">
                      <span className="admin-nav-dot" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.count !== null && (
                      <span className="mono-label admin-nav-count">
                        {item.count}
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="admin-sidebar__footer">
            <div className="admin-sync-badge">
              <span className="about-availability__dot" aria-hidden="true" />
              <span className="mono-label">LIVE SYNC ACTIVE</span>
            </div>

            <Link to="/unrented/" className="admin-sidebar__link mono-label">
              VIEW LIVE SITE ↗
            </Link>
            <button
              type="button"
              onClick={() => {
                resetTools()
                logAction('Reset catalog to default tools')
                setNotice('Restored default Unrented catalog.')
              }}
              className="admin-sidebar__link admin-sidebar__link--muted mono-label"
            >
              RESET DEFAULTS
            </button>
          </div>
        </aside>

        {/* Main Command Workspace */}
        <div className="admin-workspace">
          <div className="admin-topbar">
            <div>
              <span className="eyebrow admin-topbar__eyebrow">
                [ QUOLYTECH.COM / UNRENTED CMS ]
              </span>
              <h1 className="admin-topbar__title">
                {section === 'overview' && 'Overview'}
                {section === 'catalog' && 'Tools Catalog'}
                {section === 'editor' &&
                  (editingSlug ? 'Edit Tool' : 'Post New Tool')}
                {section === 'submissions' && 'Community Queue'}
                {section === 'builders' && 'Builders & Payouts'}
                {section === 'pipeline' && 'Sitemap & llms.txt'}
                {section === 'settings' && 'CMS Settings'}
                <span className="accent-dot">.</span>
              </h1>
            </div>

            <div className="admin-topbar__actions">
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  if (section === 'overview') setSection('catalog')
                }}
                placeholder="Search tools..."
                className="admin-search-input"
                aria-label="Search tools in CMS"
              />
              <ActionButton onClick={startCreate} variant="orange">
                POST NEW TOOL
              </ActionButton>
            </div>
          </div>

          {notice && (
            <motion.div
              className="admin-notice mono-label"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span>[ CMS ] {notice}</span>
              <button type="button" onClick={() => setNotice('')}>
                ×
              </button>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* OVERVIEW */}
          {section === 'overview' && (
            <div className="admin-stack">
              <div className="admin-kpis">
                <div className="admin-kpi-card">
                  <span className="mono-label admin-kpi-card__label">
                    LIVE OPEN TOOLS
                  </span>
                  <div className="admin-kpi-card__num">{tools.length}</div>
                </div>
                <div className="admin-kpi-card">
                  <span className="mono-label admin-kpi-card__label">
                    7D INSTALLS
                  </span>
                  <div className="admin-kpi-card__num">
                    {totalInstalls.toLocaleString()}
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <span className="mono-label admin-kpi-card__label">
                    AVG APPROVAL
                  </span>
                  <div className="admin-kpi-card__num">
                    {avgApproval}
                    <span className="accent-dot">%</span>
                  </div>
                </div>
                <div className="admin-kpi-card">
                  <span className="mono-label admin-kpi-card__label">
                    SAAS REPLACED
                  </span>
                  <div className="admin-kpi-card__num">
                    ${totalSavedMo}
                    <span className="accent-dot">/mo</span>
                  </div>
                </div>
              </div>

              <div className="admin-overview-grid">
                <div className="admin-panel-card">
                  <div className="admin-panel-card__head">
                    <span className="mono-label case-label">
                      [ 7-DAY INSTALL DISTRIBUTION ]
                    </span>
                    <button
                      type="button"
                      onClick={() => setSection('catalog')}
                      className="mono-label admin-inline-link"
                    >
                      MANAGE ALL ↗
                    </button>
                  </div>

                  <div className="admin-bars">
                    {tools.map((t) => {
                      const pct = Math.round(((t.installs7d || 0) / maxInstalls) * 100)
                      return (
                        <div key={t.slug} className="admin-bar-row">
                          <div className="admin-bar-row__meta">
                            <span className="admin-bar-row__name">
                              {t.title}
                            </span>
                            <span className="mono-label admin-bar-row__val">
                              {(t.installs7d || 0).toLocaleString()}
                            </span>
                          </div>
                          <div className="admin-bar-track">
                            <motion.div
                              className="admin-bar-fill"
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="admin-panel-card">
                  <span className="mono-label case-label">
                    [ RECENT CMS ACTIVITY ]
                  </span>
                  <div className="admin-mini-list">
                    {activityLog.map((entry) => (
                      <div key={entry.id} className="admin-mini-item">
                        <span className="admin-activity-text">{entry.action}</span>
                        <span className="mono-label admin-row-sub">
                          {entry.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CATALOG MANAGER */}
          {section === 'catalog' && (
            <div className="admin-panel-card">
              <div className="work-filters" style={{ marginTop: 0, marginBottom: 20 }}>
                {['ALL', 'CRM', 'FORMS', 'ANALYTICS', 'AUTOMATION', 'DOCS'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCatFilter(c)}
                    className={`filter-pill mono-label ${
                      catFilter === c ? 'filter-pill--active' : ''
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="recognition-table-wrap">
                <div className="recognition-head mono-label">
                  <span>TOOL</span>
                  <span>REPLACES</span>
                  <span>INSTALLS / SAVES</span>
                  <span className="recognition-year-col">ACTIONS</span>
                </div>
                <div className="recognition-rows">
                  {filteredTools.map((tool) => (
                    <div key={tool.slug} className="recognition-row admin-row">
                      <div className="admin-tool-cell">
                        <img
                          src={tool.image}
                          alt=""
                          className="admin-tool-thumb"
                        />
                        <div>
                          <div className="admin-row-title">{tool.title}</div>
                          <div className="mono-label admin-row-sub">
                            {tool.category} · {tool.platform}
                          </div>
                        </div>
                      </div>
                      <span className="recognition-cell">{tool.replacesApp}</span>
                      <span className="recognition-cell mono-label">
                        {(tool.installs7d || 0).toLocaleString()} · $
                        {tool.replacesPriceMo}/MO
                      </span>
                      <div className="admin-row-actions">
                        <button
                          type="button"
                          onClick={() => startEdit(tool)}
                          className="filter-pill mono-label"
                        >
                          EDIT
                        </button>
                        <button
                          type="button"
                          onClick={() => duplicateTool(tool)}
                          className="filter-pill mono-label"
                        >
                          COPY
                        </button>
                        <Link
                          to={`/unrented/work/${tool.slug}`}
                          className="filter-pill mono-label"
                        >
                          VIEW ↗
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            deleteTool(tool.slug)
                            logAction(`Deleted "${tool.title}"`)
                            setNotice(`Removed "${tool.title}" from catalog.`)
                          }}
                          className="filter-pill mono-label admin-delete-btn"
                        >
                          DELETE
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* POST / EDIT TOOL WITH LIVE CARD PREVIEW */}
          {section === 'editor' && (
            <div className="admin-editor-grid">
              <form className="contact-form" onSubmit={handleSave}>
                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">TOOL TITLE *</span>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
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
                      value={form.replacesApp}
                      onChange={(e) =>
                        setForm({ ...form, replacesApp: e.target.value })
                      }
                      placeholder="e.g. Mailchimp"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">
                      MONTHLY SAVINGS ($/MO)
                    </span>
                    <input
                      type="number"
                      min="0"
                      value={form.replacesPriceMo}
                      onChange={(e) =>
                        setForm({ ...form, replacesPriceMo: e.target.value })
                      }
                    />
                  </label>

                  <label className="form-field">
                    <span className="mono-label case-label">CATEGORY</span>
                    <input
                      type="text"
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      placeholder="CRM, SELF-HOSTED"
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">7D INSTALLS</span>
                    <input
                      type="number"
                      min="0"
                      value={form.installs7d}
                      onChange={(e) =>
                        setForm({ ...form, installs7d: e.target.value })
                      }
                    />
                  </label>

                  <label className="form-field">
                    <span className="mono-label case-label">APPROVAL (%)</span>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={form.approvalPct}
                      onChange={(e) =>
                        setForm({ ...form, approvalPct: e.target.value })
                      }
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">PLATFORM</span>
                    <input
                      type="text"
                      value={form.platform}
                      onChange={(e) =>
                        setForm({ ...form, platform: e.target.value })
                      }
                    />
                  </label>

                  <label className="form-field">
                    <span className="mono-label case-label">AI MODE</span>
                    <input
                      type="text"
                      value={form.aiMode}
                      onChange={(e) =>
                        setForm({ ...form, aiMode: e.target.value })
                      }
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">GITHUB URL</span>
                    <input
                      type="url"
                      value={form.githubUrl}
                      onChange={(e) =>
                        setForm({ ...form, githubUrl: e.target.value })
                      }
                    />
                  </label>

                  <label className="form-field">
                    <span className="mono-label case-label">
                      COVER IMAGE URL
                    </span>
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) =>
                        setForm({ ...form, image: e.target.value })
                      }
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span className="mono-label case-label">SUMMARY *</span>
                  <textarea
                    rows={3}
                    required
                    value={form.summary}
                    onChange={(e) =>
                      setForm({ ...form, summary: e.target.value })
                    }
                    placeholder="Short plain-English pitch for the tool..."
                  />
                </label>

                <div className="form-row">
                  <label className="form-field">
                    <span className="mono-label case-label">
                      WHY DROP THE PAID APP
                    </span>
                    <textarea
                      rows={2}
                      value={form.challenge}
                      onChange={(e) =>
                        setForm({ ...form, challenge: e.target.value })
                      }
                      placeholder="Pain point with the rented SaaS..."
                    />
                  </label>

                  <label className="form-field">
                    <span className="mono-label case-label">WHAT YOU OWN</span>
                    <textarea
                      rows={2}
                      value={form.outcome}
                      onChange={(e) =>
                        setForm({ ...form, outcome: e.target.value })
                      }
                      placeholder="Ownership outcome..."
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span className="mono-label case-label">
                    DELIVERABLES (COMMA SEPARATED)
                  </span>
                  <input
                    type="text"
                    value={form.deliverables}
                    onChange={(e) =>
                      setForm({ ...form, deliverables: e.target.value })
                    }
                  />
                </label>

                <label className="form-field">
                  <span className="mono-label case-label">
                    SETUP GUIDE STEPS (TITLE :: COMMAND PER LINE)
                  </span>
                  <textarea
                    rows={4}
                    value={form.setupRaw}
                    onChange={(e) =>
                      setForm({ ...form, setupRaw: e.target.value })
                    }
                  />
                </label>

                <label className="form-field">
                  <span className="mono-label case-label">
                    ENV VARS (KEY :: EXAMPLE :: NOTE PER LINE)
                  </span>
                  <textarea
                    rows={3}
                    value={form.envRaw}
                    onChange={(e) =>
                      setForm({ ...form, envRaw: e.target.value })
                    }
                  />
                </label>

                <div className="work-filters" style={{ marginTop: 0 }}>
                  <ActionButton type="submit" variant="orange">
                    {editingSlug ? 'SAVE CHANGES' : 'PUBLISH TOOL'}
                  </ActionButton>
                  <ActionButton
                    onClick={() => {
                      setSection('catalog')
                      setEditingSlug(null)
                    }}
                    variant="dark"
                  >
                    CANCEL
                  </ActionButton>
                </div>
              </form>

              <div className="admin-preview-col">
                <span className="mono-label case-label">
                  [ LIVE CARD PREVIEW ]
                </span>
                <div className="work-card admin-live-card">
                  <div className="work-card__link">
                    <img
                      src={form.image || unrentedCrmImg}
                      alt=""
                      className="work-card__img"
                    />
                    <div className="work-card__gradient" aria-hidden="true" />
                    <div className="work-card__top">
                      <span className="work-pill work-pill--dark">
                        {form.category || 'OPEN SOURCE'}
                      </span>
                      <span className="work-pill work-pill--cream">
                        SAVE ${Number(form.replacesPriceMo) || 0}/MO
                      </span>
                    </div>
                    <div className="work-card__bottom">
                      <span className="mono-label work-card__client">
                        {form.approvalPct}% APPROVAL · {form.installs7d} INSTALLS
                      </span>
                      <h3 className="work-card__title">
                        {form.title || 'Your Tool Title'}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUBMISSIONS QUEUE */}
          {section === 'submissions' && (
            <div className="admin-panel-card">
              <span className="mono-label case-label">
                [ COMMUNITY REPO SUBMISSIONS ]
              </span>
              {submissions.length === 0 ? (
                <p className="case-copy">No pending submissions right now.</p>
              ) : (
                <div className="services-matrix">
                  {submissions.map((sub) => (
                    <div key={sub.id} className="service-matrix-row">
                      <div>
                        <span className="mono-label case-label">
                          {sub.submittedBy} · {sub.status}
                        </span>
                        <h2 className="service-matrix-title">{sub.title}</h2>
                      </div>
                      <p className="case-copy">{sub.summary}</p>
                      <div className="service-matrix-meta">
                        <span className="mono-label">
                          REPLACES {sub.replacesApp}
                        </span>
                        <span className="mono-label service-matrix-price">
                          ${sub.replacesPriceMo}/MO SAVED
                        </span>
                      </div>
                      <div className="admin-row-actions">
                        <button
                          type="button"
                          onClick={() => approveSubmission(sub)}
                          className="filter-pill filter-pill--active mono-label"
                        >
                          PUBLISH
                        </button>
                        <button
                          type="button"
                          onClick={() => rejectSubmission(sub)}
                          className="filter-pill mono-label admin-delete-btn"
                        >
                          DISMISS
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* BUILDERS & TIERS */}
          {section === 'builders' && (
            <div className="admin-panel-card">
              <span className="mono-label case-label">
                [ BUILDER VERIFICATION &amp; 50/50 AI PAYOUTS ]
              </span>
              <div className="recognition-table-wrap">
                <div className="recognition-head mono-label">
                  <span>BUILDER</span>
                  <span>TIER</span>
                  <span>WEEKLY USERS / PAYOUT</span>
                  <span className="recognition-year-col">STATUS</span>
                </div>
                <div className="recognition-rows">
                  {builders.map((b) => (
                    <div key={b.handle} className="recognition-row admin-row">
                      <div>
                        <div className="admin-row-title">{b.name}</div>
                        <div className="mono-label admin-row-sub">
                          @{b.handle}
                        </div>
                      </div>
                      <span className="recognition-cell">{b.tier}</span>
                      <span className="recognition-cell mono-label">
                        {b.weeklyUsers.toLocaleString()} · {b.payout}
                      </span>
                      <div className="admin-row-actions">
                        <button
                          type="button"
                          onClick={() => toggleBuilderVerified(b.handle)}
                          className={`filter-pill mono-label ${
                            b.verified ? 'filter-pill--active' : ''
                          }`}
                        >
                          {b.verified ? 'VERIFIED ✓' : 'VERIFY'}
                        </button>
                        <Link
                          to={`/unrented/u/${b.handle}`}
                          className="filter-pill mono-label"
                        >
                          PROFILE ↗
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SITEMAP & LLMS.TXT PIPELINE */}
          {section === 'pipeline' && (
            <div className="admin-overview-grid">
              <div className="admin-panel-card">
                <div className="admin-panel-card__head">
                  <span className="mono-label case-label">
                    [ LIVE SITEMAP.XML PREVIEW ]
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(generatedSitemap)
                      logAction('Copied generated sitemap.xml')
                      setNotice('Copied live sitemap.xml to clipboard.')
                    }}
                    className="filter-pill mono-label"
                  >
                    COPY XML
                  </button>
                </div>
                <pre className="admin-code-preview">{generatedSitemap}</pre>
              </div>

              <div className="admin-panel-card">
                <div className="admin-panel-card__head">
                  <span className="mono-label case-label">
                    [ LIVE LLMS.TXT PREVIEW ]
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(generatedLlms)
                      logAction('Copied generated llms.txt')
                      setNotice('Copied live llms.txt to clipboard.')
                    }}
                    className="filter-pill mono-label"
                  >
                    COPY TXT
                  </button>
                </div>
                <pre className="admin-code-preview">{generatedLlms}</pre>
              </div>
            </div>
          )}

          {/* CMS SETTINGS */}
          {section === 'settings' && (
            <div className="admin-panel-card">
              <span className="mono-label case-label">
                [ PIPELINE &amp; EXPORT ]
              </span>
              <h2 className="case-next-title" style={{ marginBottom: 12 }}>
                Unrented CMS Storage
              </h2>
              <p className="case-copy" style={{ marginBottom: 24 }}>
                Changes made here persist immediately in your browser&apos;s
                local CMS store (`unrented_cms_tools_v1`) and update every page
                across `/unrented/`.
              </p>
              <div className="work-filters" style={{ marginTop: 0 }}>
                <ActionButton onClick={exportCatalogJson} variant="dark">
                  EXPORT CATALOG JSON
                </ActionButton>
                <ActionButton
                  onClick={() => {
                    resetTools()
                    logAction('Reset catalog to default tools')
                    setNotice('Restored default Unrented catalog.')
                  }}
                  variant="orange"
                >
                  RESET TO DEFAULTS
                </ActionButton>
              </div>
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}
