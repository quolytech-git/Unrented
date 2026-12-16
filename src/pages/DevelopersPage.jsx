import { copyText } from '../clipboard'
import { useState } from 'react'
import ActionButton from '../components/ActionButton'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

const ENDPOINTS = [
  { method: 'POST', path: '/api/v1/chat/completions', desc: 'OpenAI-compatible chat & streaming' },
  { method: 'POST', path: '/api/v1/messages', desc: 'Anthropic-compatible messages API' },
  { method: 'POST', path: '/api/v1/embeddings', desc: 'Vector embeddings with zero markup' },
  { method: 'POST', path: '/api/v1/jobs', desc: 'Cloud render jobs (FFmpeg, Chromium, Node, Python)' },
  { method: 'GET', path: '/api/v1/wallet', desc: 'Live micros balance & usage breakdown' },
]

const TIERS = [
  { alias: 'unrented-fast', target: 'Fast tier (gpt-4o-mini / haiku alias)', cost: '$1.00 / 1K uses' },
  { alias: 'unrented-balanced', target: 'Default tier (gpt-4o / sonnet alias)', cost: '$10.00 / 1K uses' },
  { alias: 'unrented-smart', target: 'Reasoning tier (opus / pro alias)', cost: '$18.00 / 1K uses' },
]

export default function DevelopersPage() {
  const [copied, setCopied] = useState(false)
  const curlSnippet = `curl https://quolytech.com/unrented/api/v1/chat/completions \\
  -H "Authorization: Bearer qt_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"model":"unrented-balanced","messages":[{"role":"user","content":"Hello"}]}'`

  const copyCurl = async () => {
    if (!await copyText(curlSnippet)) return
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ DEVELOPERS &amp; API ]</span>
          <h1 className="display-section">
            Developers<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            OpenAI and Anthropic compatible endpoints with micros accounting.
            Bring your own key, run local Ollama models, or let users run on
            one shared Unrented balance.
          </p>
          <div className="work-filters">
            <button
              type="button"
              onClick={copyCurl}
              className={`filter-pill mono-label ${copied ? 'filter-pill--active' : ''}`}
            >
              {copied ? 'COPIED CURL ✓' : 'COPY QUICKSTART CURL'}
            </button>
            <ActionButton to="/unrented/submit" variant="dark">
              PUBLISH A REPO
            </ActionButton>
          </div>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container">
          <div className="contact-form" style={{ marginBottom: 48 }}>
            <span className="mono-label case-label">[ QUICKSTART — BASE URL ]</span>
            <pre
              className="mono-label"
              style={{
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
                textTransform: 'none',
                lineHeight: 1.6,
              }}
            >
              {curlSnippet}
            </pre>
          </div>

          <span className="mono-label case-label">[ MODEL ALIASES ]</span>
          <div className="recognition-table-wrap" style={{ marginBottom: 48 }}>
            <div className="recognition-head mono-label">
              <span>ALIAS</span>
              <span>MAPPING</span>
              <span>ACCOUNTING</span>
              <span className="recognition-year-col">ESTIMATE</span>
            </div>
            <div className="recognition-rows">
              {TIERS.map((t) => (
                <div key={t.alias} className="recognition-row">
                  <span className="recognition-project">{t.alias}</span>
                  <span className="recognition-cell">{t.target}</span>
                  <span className="recognition-cell">Micros (1M = $1.00)</span>
                  <span className="recognition-cell recognition-year-col mono-label">
                    {t.cost}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <span className="mono-label case-label">[ CORE ENDPOINTS ]</span>
          <div className="services-matrix">
            {ENDPOINTS.map((ep) => (
              <div key={ep.path} className="service-matrix-row">
                <span className="mono-label service-matrix-price">{ep.method}</span>
                <span className="mono-label">{ep.path}</span>
                <p className="case-copy">{ep.desc}</p>
                <span className="filter-pill mono-label">JSON / SSE</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
