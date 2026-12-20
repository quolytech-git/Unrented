import { copyText } from '../clipboard'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTools } from '../context/ToolsContext'
import { isReleased, toolName } from '../tools'
import { StarburstIcon } from './Navbar'
import './UnrentedAssistant.css'

const SITE_TOUR_STEPS = [
  {
    id: 'welcome',
    badge: 'STEP 01 / 03 — WELCOME',
    title: 'Welcome to Unrented.',
    text: 'Tools you own, not rent. Let me show you what we are building.',
    route: '/',
    selector: '.hero-card',
    cta: 'SHOW ME THE TOOLS',
  },
  {
    id: 'catalog',
    badge: 'STEP 02 / 03 — TOOLS',
    title: 'See what is coming.',
    text: 'Each card shows a tool and the paid app it is an alternative to. Our own tools are coming soon.',
    route: '/work',
    selector: '.work-archive-grid',
    cta: 'NEXT',
  },
  {
    id: 'setup',
    badge: 'STEP 03 / 03 — SELF-HOST',
    title: 'Copy the setup commands.',
    text: 'Each released tool has setup steps you can copy, plus the settings it needs.',
    route: '/work/quoly-crm-open-source',
    selector: '.setup-guide-card',
    cta: 'FINISH TOUR',
  },
]

const QUICK_PROMPTS = [
  'Which tool replaces HubSpot?',
  'How do I self-host?',
  'Show me Pricing',
  'Submit a repo',
]

export default function UnrentedAssistant() {
  const { tools } = useTools()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const [panelOpen, setPanelOpen] = useState(false)
  const [tourSteps, setTourSteps] = useState(SITE_TOUR_STEPS)
  const [tourIndex, setTourIndex] = useState(null)
  const [copiedCmd, setCopiedCmd] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hey! I’m your Unrented Guide. Ask me about a planned tool, pricing or submitting a project, or start the guided tour.',
    },
  ])

  // Detect if user is currently on a tool detail/setup page
  const toolSlugMatch = pathname.match(/^\/work\/([^/]+)$/)
  const currentTool = toolSlugMatch
    ? tools.find((t) => t.slug === toolSlugMatch[1])
    : null

  useEffect(() => {
    if (tourIndex === null) return
    const expected = tourSteps[tourIndex]?.route || tourSteps[tourIndex]?.toolPath
    if (expected && expected !== pathname) setTourIndex(null)
  }, [pathname])

  const buildToolTour = (tool) => {
    const rawSteps = tool.setupSteps || []
    const total = rawSteps.length + (tool.envVars?.length ? 1 : 0)

    const mapped = rawSteps.map((s, idx) => ({
      id: `tool-step-${idx}`,
      badge: `SETUP ${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')} — ${tool.title.split(' ')[0].toUpperCase()}`,
      title: s.title,
      text: `Run this command in your terminal to complete step ${idx + 1}.`,
      command: s.command,
      selector: `#setup-step-${idx}`,
      cta: idx === total - 1 ? 'FINISH SETUP' : 'DONE, NEXT STEP',
    }))

    if (tool.envVars?.length) {
      mapped.push({
        id: 'tool-env',
        badge: `SETUP ${String(total).padStart(2, '0')} / ${String(total).padStart(2, '0')} — ENV VARS`,
        title: 'Set your environment keys.',
        text: `Add ${tool.envVars.map((e) => e.key).join(', ')} to your .env file so your database and secrets stay 100% yours.`,
        selector: '.setup-env-section',
        cta: 'FINISH SETUP',
      })
    }

    return mapped.map(step => ({ ...step, toolPath: pathname }))
  }

  const startTour = () => {
    setPanelOpen(false)
    setCopiedCmd(false)

    if (currentTool && isReleased(currentTool) && (currentTool.setupSteps?.length || currentTool.envVars?.length)) {
      const steps = buildToolTour(currentTool)
      setTourSteps(steps)
      setTourIndex(0)
      setTimeout(() => {
        document
          .querySelector(steps[0].selector)
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 200)
      return
    }

    const example = tools.find(t => isReleased(t) && t.setupSteps?.length)
    setTourSteps(SITE_TOUR_STEPS.flatMap(step => {
      if (step.id !== 'setup') return [step]
      return example ? [{ ...step, route: '/work/' + example.slug }] : []
    }))
    setTourIndex(0)
    const first = SITE_TOUR_STEPS[0]
    navigate(first.route)
    setTimeout(() => {
      document
        .querySelector(first.selector)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 350)
  }

  useEffect(() => {
    const onCustomTrigger = () => startTour()
    window.addEventListener('unrented:start-tool-tour', onCustomTrigger)
    return () =>
      window.removeEventListener('unrented:start-tool-tour', onCustomTrigger)
  }, [currentTool])

  const nextTourStep = () => {
    setCopiedCmd(false)
    const next = tourIndex + 1
    if (next >= tourSteps.length) {
      setTourIndex(null)
      return
    }
    setTourIndex(next)
    const step = tourSteps[next]
    if (step.route) {
      navigate(step.route)
    }
    setTimeout(() => {
      document
        .querySelector(step.selector)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, step.route ? 450 : 180)
  }

  const answerQuestion = (rawQuery) => {
    const q = rawQuery.trim()
    if (!q) return
    const lower = q.toLowerCase()
    const released = tools.filter(isReleased).length

    let reply = {
      role: 'bot',
      text: `We list ${tools.length} open-source tools, ${released} of them released. Tell me which paid app you want to replace.`,
      actionLabel: 'BROWSE ALL TOOLS ↗',
      actionRoute: '/work',
    }

    const matchedTool = tools.find(
      (t) =>
        t.title.toLowerCase().includes(lower) ||
        (t.replacesApp || '').toLowerCase().includes(lower) ||
        lower.includes((t.replacesApp || '').toLowerCase().split(' ')[0]) ||
        lower.includes(t.title.toLowerCase().split(' ')[0])
    )

    if (matchedTool && !isReleased(matchedTool)) {
      reply = {
        role: 'bot',
        text: `${toolName(matchedTool)} is our planned alternative to ${matchedTool.replacesApp}. It is coming soon, so you can't download it yet.`,
        actionLabel: 'SEE THE PLAN ↗',
        actionRoute: `/work/${matchedTool.slug}`,
      }
    } else if (matchedTool) {
      const firstCmd = matchedTool.setupSteps?.[0]?.command || 'docker compose up -d'
      reply = {
        role: 'bot',
        text: `${matchedTool.title} ($${matchedTool.replacesPriceMo}/mo saved). Quick setup: "${firstCmd}"`,
        actionLabel: `OPEN ${matchedTool.title.split(' ')[0].toUpperCase()} GUIDE ↗`,
        actionRoute: `/work/${matchedTool.slug}`,
      }
    } else if (lower.includes('submit') || lower.includes('publish') || lower.includes('post')) {
      reply = {
        role: 'bot',
        text: 'Built an open-source tool? Submit the repo and its setup steps. Maintainers review it before it goes live.',
        actionLabel: 'SUBMIT A REPO ↗',
        actionRoute: '/submit',
      }
    } else if (lower.includes('pric') || lower.includes('cost') || lower.includes('free')) {
      reply = {
        role: 'bot',
        text: 'Our tools will be free to host yourself. An optional shared AI balance is coming soon too. Nothing is on sale yet.',
        actionLabel: 'VIEW PRICING ↗',
        actionRoute: '/pricing',
      }
    } else if (lower.includes('host') || lower.includes('set up') || lower.includes('setup') || lower.includes('install')) {
      reply = {
        role: 'bot',
        text: released
          ? 'Open a released tool, copy the commands from its setup guide, and run them on your own server.'
          : 'Our tools are coming soon. Each one will have a setup guide with commands to copy once it is released.',
        actionLabel: 'SEE THE TOOLS ↗',
        actionRoute: '/work',
      }
    }

    setMessages((prev) => [...prev, { role: 'user', text: q }, reply])
    setInput('')
  }

  const activeStep = tourIndex !== null ? tourSteps[tourIndex] : null

  return (
    <>
      {/* Floating Assistant Trigger Pill (Bottom-Left) */}
      <button
        type="button"
        onClick={() => setPanelOpen((prev) => !prev)}
        className="assist-fab"
        aria-label="Open Unrented Assistant"
      >
        <span className="assist-fab__star">
          <StarburstIcon size={16} />
        </span>
        <span className="mono-label">
          {currentTool && isReleased(currentTool) ? 'GUIDE THIS SETUP' : 'ASSIST / GUIDE'}
        </span>
      </button>

      {/* Assistant Chat Drawer */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            className="assist-drawer"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Unrented Assistant"
          >
            <div className="assist-drawer__head">
              <div className="assist-drawer__title">
                <span className="assist-fab__star">
                  <StarburstIcon size={16} />
                </span>
                <span>Unrented Guide</span>
              </div>
              <div className="assist-drawer__head-actions">
                <button
                  type="button"
                  onClick={startTour}
                  className="assist-tour-btn mono-label"
                >
                  {currentTool && isReleased(currentTool) ? '▶ SETUP TOUR' : '▶ INTRO TOUR'}
                </button>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  className="assist-close-btn mono-label"
                  aria-label="Close assistant"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="assist-messages">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`assist-msg assist-msg--${m.role}`}
                >
                  <p>{m.text}</p>
                  {m.actionRoute && (
                    <button
                      type="button"
                      onClick={() => {
                        navigate(m.actionRoute)
                        setPanelOpen(false)
                      }}
                      className="assist-msg__cta mono-label"
                    >
                      {m.actionLabel}
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="assist-quick-row">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => answerQuestion(q)}
                  className="assist-chip mono-label"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              className="assist-input-row"
              onSubmit={(e) => {
                e.preventDefault()
                answerQuestion(input)
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about a tool or setup..."
                className="assist-input"
              />
              <button type="submit" className="assist-send mono-label">
                ASK ↗
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FIFA Mobile Style Spotlight Walkthrough Overlay */}
      <AnimatePresence>
        {activeStep && (
          <motion.div
            className="tour-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              key={activeStep.id}
              className="tour-coach-card"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
              <div className="tour-coach-top">
                <span className="mono-label tour-coach-badge">
                  <StarburstIcon size={14} /> {activeStep.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setTourIndex(null)}
                  className="mono-label tour-skip-btn"
                >
                  SKIP ×
                </button>
              </div>

              <h3 className="tour-coach-title">{activeStep.title}</h3>
              <p className="tour-coach-text">{activeStep.text}</p>

              {activeStep.command && (
                <div className="tour-cmd-box">
                  <code className="tour-cmd-code">{activeStep.command}</code>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!await copyText(activeStep.command)) return
                      setCopiedCmd(true)
                    }}
                    className="setup-copy-btn mono-label"
                  >
                    {copiedCmd ? 'COPIED ✓' : 'COPY'}
                  </button>
                </div>
              )}

              <div className="tour-coach-footer">
                <div className="tour-dots">
                  {tourSteps.map((s, idx) => (
                    <span
                      key={s.id}
                      className={`tour-dot ${
                        idx === tourIndex ? 'tour-dot--active' : ''
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextTourStep}
                  className="tour-next-btn mono-label"
                >
                  {activeStep.cta} →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
