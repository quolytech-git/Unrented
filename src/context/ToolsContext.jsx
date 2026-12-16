import { api, submit } from '../api'
import { createContext, useContext, useEffect, useState } from 'react'
import { PROJECTS } from '../data/projects'
import unrentedCrmImg from '../assets/unrented-crm.jpg'
import unrentedReelPosterImg from '../assets/unrented-reel-poster.jpg'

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
  const [tools, setTools] = useState(PROJECTS)
  useEffect(() => {
    let current = true
    if (user !== undefined) api('catalog').then(result => {
      if (current) setTools(result.tools)
    }).catch(error => console.error(error.message))
    return () => { current = false }
  }, [user])

  async function mutate(action, data) {
    const result = await submit(action, data)
    if (result?.tools) setTools(result.tools)
    return result
  }
  const addTool = tool => mutate('create', tool)
  const updateTool = (slug, tool) => mutate('update', { ...tool, slug })
  const deleteTool = slug => mutate('delete', { slug })
  const resetTools = () => mutate('reset', { tools: PROJECTS })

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
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions))
    } catch {
      // Ignore storage quota errors
    }
  }, [submissions])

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
