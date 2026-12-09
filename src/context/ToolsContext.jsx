import { createContext, useContext, useEffect, useState } from 'react'
import { PROJECTS } from '../data/projects'
import unrentedCrmImg from '../assets/unrented-crm.jpg'
import unrentedReelPosterImg from '../assets/unrented-reel-poster.jpg'

const STORAGE_KEY = 'unrented_cms_tools_v1'
const ToolsContext = createContext(null)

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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tools))
    } catch {
      // Ignore storage quota errors
    }
  }, [tools])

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

  const resetTools = () => {
    setTools(PROJECTS)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <ToolsContext.Provider
      value={{ tools, addTool, updateTool, deleteTool, toggleUpvote, resetTools }}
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
