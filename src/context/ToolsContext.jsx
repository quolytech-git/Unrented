import { createContext, useContext, useEffect, useState } from 'react'
import { PROJECTS } from '../data/projects'

const STORAGE_KEY = 'unrented_cms_tools_v1'
const ToolsContext = createContext(null)

export function ToolsProvider({ children }) {
  const [tools, setTools] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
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
    setTools((prev) => [newTool, ...prev])
  }

  const updateTool = (slug, patch) => {
    setTools((prev) =>
      prev.map((item) => (item.slug === slug ? { ...item, ...patch } : item))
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
