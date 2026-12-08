import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTools } from '../context/ToolsContext'
import ActionButton from '../components/ActionButton'
import './Pages.css'
import './AdminPage.css'

const EMPTY_FORM = {
  title: '',
  slug: '',
  replacesApp: '',
  replacesPriceMo: 49,
  category: 'OPEN SOURCE, WEB',
  aiMode: 'No AI needed',
  aiFilter: 'none',
  platform: 'Docker / Web',
  githubUrl: 'https://github.com/quolytech-git/',
  image: '/images/unrented-crm.jpg',
  summary: '',
  deliverables: 'MIT License, Docker Compose, REST API',
  setupRaw:
    'Clone repository :: git clone https://github.com/quolytech-git/tool.git\nBoot container :: docker compose up -d',
}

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

export default function AdminPage() {
  const { tools, addTool, updateTool, deleteTool, resetTools } = useTools()
  const [tab, setTab] = useState('catalog')
  const [editingSlug, setEditingSlug] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [notice, setNotice] = useState('')

  const totalInstalls = tools.reduce((sum, t) => sum + (t.installs7d || 0), 0)
  const totalSavedMo = tools.reduce((sum, t) => sum + (t.replacesPriceMo || 0), 0)
  const avgApproval = tools.length
    ? Math.round(tools.reduce((sum, t) => sum + (t.approvalPct || 90), 0) / tools.length)
    : 0

  const startCreate = () => {
    setEditingSlug(null)
    setForm(EMPTY_FORM)
    setTab('editor')
  }

  const startEdit = (tool) => {
    setEditingSlug(tool.slug)
    setForm({
      title: tool.title || '',
      slug: tool.slug || '',
      replacesApp: tool.replacesApp || '',
      replacesPriceMo: tool.replacesPriceMo || 49,
      category: tool.category || 'OPEN SOURCE',
      aiMode: tool.aiMode || 'No AI needed',
      aiFilter: tool.aiFilter || 'none',
      platform: tool.platform || 'Docker / Web',
      githubUrl: tool.githubUrl || '',
      image: tool.image || '/images/unrented-crm.jpg',
      summary: tool.summary || '',
      deliverables: (tool.deliverables || []).join(', '),
      setupRaw: (tool.setupSteps || [])
        .map((s) => `${s.title} :: ${s.command}`)
        .join('\n'),
    })
    setTab('editor')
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
      approvalPct: editingSlug
        ? tools.find((t) => t.slug === editingSlug)?.approvalPct || 92
        : 95,
      installs7d: editingSlug
        ? tools.find((t) => t.slug === editingSlug)?.installs7d || 120
        : 120,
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
      image: form.image.trim() || '/images/unrented-crm.jpg',
      summary: form.summary.trim(),
      deliverables: form.deliverables
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean),
      challenge: `Replacing ${form.replacesApp || 'rented SaaS'} eliminates recurring monthly seat fees and vendor lock-in.`,
      outcome: `Self-hosted ${form.title} deployed on your own infrastructure with full source ownership.`,
      setupSteps: parseSetupSteps(form.setupRaw),
    }

    if (editingSlug) {
      updateTool(editingSlug, payload)
      setNotice(`Updated "${payload.title}" across the live site.`)
    } else {
      addTool(payload)
      setNotice(`Published "${payload.title}" to the live catalog.`)
    }

    setTab('catalog')
    setEditingSlug(null)
  }

  return (
    <main className="subpage">
      <section className="admin-hero-wrap">
        <div className="admin-hero-card section-card-shell">
          <div className="admin-hero-top">
            <div>
              <span className="eyebrow admin-eyebrow">
                [ UNRENTED CMS — ADMIN COMMAND ]
              </span>
              <h1 className="display-subsection">
                Dashboard<span className="accent-dot">.</span>
              </h1>
            </div>
            <ActionButton onClick={startCreate} variant="orange">
              POST NEW TOOL
            </ActionButton>
          </div>

          <div className="admin-kpis">
            <div className="admin-kpi-box">
              <div className="admin-kpi-num">{tools.length}</div>
              <span className="mono-label admin-kpi-label">LIVE OPEN TOOLS</span>
            </div>
            <div className="admin-kpi-box">
              <div className="admin-kpi-num">
                {totalInstalls.toLocaleString()}
              </div>
              <span className="mono-label admin-kpi-label">7D INSTALLS</span>
            </div>
            <div className="admin-kpi-box">
              <div className="admin-kpi-num">
                {avgApproval}
                <span className="accent-dot">%</span>
              </div>
              <span className="mono-label admin-kpi-label">AVG APPROVAL</span>
            </div>
            <div className="admin-kpi-box">
              <div className="admin-kpi-num">
                ${totalSavedMo}
                <span className="accent-dot">/mo</span>
              </div>
              <span className="mono-label admin-kpi-label">SAAS REPLACED</span>
            </div>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="admin-toolbar">
            <div className="work-filters" style={{ marginTop: 0 }}>
              <button
                type="button"
                onClick={() => setTab('catalog')}
                className={`filter-pill mono-label ${
                  tab === 'catalog' ? 'filter-pill--active' : ''
                }`}
              >
                CATALOG ({tools.length})
              </button>
              <button
                type="button"
                onClick={startCreate}
                className={`filter-pill mono-label ${
                  tab === 'editor' && !editingSlug ? 'filter-pill--active' : ''
                }`}
              >
                + POST NEW TOOL
              </button>
              {editingSlug && (
                <span className="filter-pill filter-pill--active mono-label">
                  EDITING: {editingSlug}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                resetTools()
                setNotice('Restored default Unrented catalog.')
              }}
              className="mono-label admin-reset-btn"
            >
              RESET TO DEFAULTS
            </button>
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

          {tab === 'catalog' ? (
            <div className="recognition-table-wrap">
              <div className="recognition-head mono-label">
                <span>TOOL</span>
                <span>REPLACES</span>
                <span>INSTALLS / SAVES</span>
                <span className="recognition-year-col">ACTIONS</span>
              </div>
              <div className="recognition-rows">
                {tools.map((tool) => (
                  <div key={tool.slug} className="recognition-row admin-row">
                    <div>
                      <div className="admin-row-title">{tool.title}</div>
                      <div className="mono-label admin-row-sub">
                        {tool.category} · {tool.platform}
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
          ) : (
            <form className="contact-form" onSubmit={handleSave}>
              <div className="form-row">
                <label className="form-field">
                  <span className="mono-label case-label">TOOL TITLE *</span>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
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
                  <span className="mono-label case-label">PLATFORM</span>
                  <input
                    type="text"
                    value={form.platform}
                    onChange={(e) =>
                      setForm({ ...form, platform: e.target.value })
                    }
                    placeholder="Docker / Web"
                  />
                </label>

                <label className="form-field">
                  <span className="mono-label case-label">AI MODE</span>
                  <input
                    type="text"
                    value={form.aiMode}
                    onChange={(e) => setForm({ ...form, aiMode: e.target.value })}
                    placeholder="No AI needed"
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
                  <span className="mono-label case-label">COVER IMAGE URL</span>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                  />
                </label>
              </div>

              <label className="form-field">
                <span className="mono-label case-label">SUMMARY *</span>
                <textarea
                  rows={3}
                  required
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  placeholder="Short plain-English pitch for the tool..."
                />
              </label>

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
                  SETUP GUIDE STEPS (ONE PER LINE: TITLE :: COMMAND)
                </span>
                <textarea
                  rows={4}
                  value={form.setupRaw}
                  onChange={(e) =>
                    setForm({ ...form, setupRaw: e.target.value })
                  }
                />
              </label>

              <div className="work-filters" style={{ marginTop: 0 }}>
                <ActionButton type="submit" variant="orange">
                  {editingSlug ? 'SAVE CHANGES' : 'PUBLISH TOOL'}
                </ActionButton>
                <ActionButton
                  onClick={() => {
                    setTab('catalog')
                    setEditingSlug(null)
                  }}
                  variant="dark"
                >
                  CANCEL
                </ActionButton>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
