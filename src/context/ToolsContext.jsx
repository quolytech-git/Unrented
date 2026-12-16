import { createContext, useContext, useEffect, useState } from 'react'
import { api, submit } from '../api'
import { PROJECTS } from '../data/projects'

const initialState = { tools: [], submissions: [], builders: [], activityLog: [] }

const ToolsContext = createContext(null)

export function ToolsProvider({ children }) {
  const [user, setAccount] = useState(undefined)
  const [state, setState] = useState(initialState)
  function setUser(account) {
    setState(initialState)
    setAccount(account)
  }

  useEffect(() => {
    let current = true
    api('session').then(result => { if (current) setUser(result.user) })
      .catch(() => { if (current) setUser(null) })
    return () => { current = false }
  }, [])

  useEffect(() => {
    let current = true
    const refresh = () => api('catalog').then(result => {
      if (!current) return
      if (result.viewer?.id !== user?.id || result.viewer?.admin !== user?.admin) {
        setAccount(result.viewer)
      }
      setState(result)
    }).catch(error => {
      if (current && user?.admin) setUser(null)
      console.error(error.message)
    })
    if (user !== undefined) refresh()
    const timer = setInterval(() => {
      if (!document.hidden && user !== undefined) refresh()
    }, 60000)
    return () => { current = false; clearInterval(timer) }
  }, [user])

  async function mutate(action, data) {
    const result = await submit(action, data)
    if (result?.tools) setState(result)
    return result
  }

  return (
    <ToolsContext.Provider value={{
      ...state, user, setUser, ready: Boolean(state.viewer !== undefined),
      toggleBuilderVerified: handle => mutate('verify', { handle }),
      logAction: event => mutate('record', { event }),
      addTool: tool => mutate('create', tool),
      updateTool: (slug, tool) => mutate('update', { ...tool, slug }),
      deleteTool: slug => mutate('delete', { slug }),
      resetTools: () => mutate('reset', { tools: PROJECTS }),
      toggleUpvote: (slug, voted) => mutate('vote', { slug, voted }),
      addSubmission: data => mutate('apply', data),
      removeSubmission: (id, tool) => mutate(tool ? 'approve' : 'reject', { id, tool }),
    }}>
      {children}
    </ToolsContext.Provider>
  )
}

export function useTools() {
  const ctx = useContext(ToolsContext)
  if (!ctx) throw new Error('Missing ToolsProvider')
  return ctx
}
