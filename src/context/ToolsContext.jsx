import { api } from '../api'
import { createContext, useContext, useEffect, useState } from 'react'
import { PROJECTS } from '../data/projects'
import unrentedCrmImg from '../assets/unrented-crm.jpg'
import unrentedReelPosterImg from '../assets/unrented-reel-poster.jpg'

const STORAGE_KEY = 'unrented_cms_tools_v1'
const SUBMISSIONS_KEY = 'unrented_cms_submissions_v1'
const ToolsContext = createContext(null)

const DEFAULT_SUBMISSIONS = [
  {
    id: 'sub-1',
    title: 'QuolyMail replaces Mailchimp',
    replacesApp: 'Mailchimp',
    replacesPriceMo: 75,
    category: 'EMAIL, SELF-HOSTED',
    aiMode: 'No AI needed',
    aiFilter: 'none',
    platform: 'Docker / Web',
    license: 'MIT License',
    githubUrl: 'https://github.com/quolytech-git/quoly-mail',
    submittedBy: '@oresti',
    builderName: 'Oresti K.',
    status: 'PENDING REVIEW',
    summary: 'Self-hosted transactional & campaign mailer with DKIM and webhooks.',
    setupSteps: [
      { title: 'Clone repository', command: 'git clone https://github.com/quolytech-git/quoly-mail.git' },
      { title: 'Start with Docker', command: 'docker compose up -d' },
    ],
  },
  {
    id: 'sub-2',
    title: 'QuolyCal replaces Calendly',
    replacesApp: 'Calendly',
    replacesPriceMo: 16,
    category: 'SCHEDULING, WEB',
    aiMode: 'No AI needed',
    aiFilter: 'none',
    platform: 'Docker / Web',
    license: 'MIT License',
    githubUrl: 'https://github.com/quolytech-git/quoly-cal',
    submittedBy: '@marchetti',
    builderName: 'Léa Marchetti',
    status: 'PENDING REVIEW',
    summary: 'Open-source booking links synced with your own CalDAV or Google Calendar.',
    setupSteps: [
      { title: 'Clone repository', command: 'git clone https://github.com/quolytech-git/quoly-cal.git' },
      { title: 'Start with Docker', command: 'docker compose up -d' },
    ],
  },
]

function normalizeToolImage(tool) {
  if (tool.image === '/images/unrented-crm.jpg') {
    return { ...tool, image: unrentedCrmImg }
  }
  if (tool.image === '/images/unrented-reel-poster.jpg') {
    return { ...tool, image: unrentedReelPosterImg }
  }
  return tool
}

export function ToolsProvider({ children }) {
  const [user, setUser] = useState(undefined)
  useEffect(() => { api('session').then(r => setUser(r.user)).catch(() => setUser(null)) }, [])
  const [tools, setTools] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(normalizeToolImage)
        }
      }
    } catch {
      // Fallback to default seed
    }
    return PROJECTS
  })

  const [submissions, setSubmissions] = useState(() => {
    try {
      const saved = localStorage.getItem(SUBMISSIONS_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // Fallback to default seed
    }
    return DEFAULT_SUBMISSIONS
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tools))
    } catch {
      // Ignore storage quota errors
    }
  }, [tools])

  useEffect(() => {
    try {
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions))
    } catch {
      // Ignore storage quota errors
    }
  }, [submissions])

  const addTool = (newTool) => {
    setTools((prev) => [normalizeToolImage(newTool), ...prev])
  }

  const updateTool = (slug, patch) => {
    setTools((prev) =>
      prev.map((item) =>
        item.slug === slug ? normalizeToolImage({ ...item, ...patch }) : item
      )
    )
  }

  const deleteTool = (slug) => {
    setTools((prev) => prev.filter((item) => item.slug !== slug))
  }

  const toggleUpvote = (slug, delta) => {
    setTools((prev) =>
      prev.map((item) =>
        item.slug === slug
          ? { ...item, upvotes: Math.max(0, (item.upvotes || 0) + delta) }
          : item
      )
    )
  }

  const addSubmission = (submission) => {
    setSubmissions((prev) => [submission, ...prev])
  }

  const removeSubmission = (id) => {
    setSubmissions((prev) => prev.filter((item) => item.id !== id))
  }

  const resetTools = () => {
    setTools(PROJECTS)
    setSubmissions(DEFAULT_SUBMISSIONS)
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(SUBMISSIONS_KEY)
  }

  return (
    <ToolsContext.Provider
      value={{ user, setUser,
        tools,
        addTool,
        updateTool,
        deleteTool,
        toggleUpvote,
        submissions,
        addSubmission,
        removeSubmission,
        resetTools,
      }}
    >
      {children}
    </ToolsContext.Provider>
  )
}

export function useTools() {
  const ctx = useContext(ToolsContext)
  if (!ctx) {
    throw new Error('useTools must be used within ToolsProvider')
  }
  return ctx
}
