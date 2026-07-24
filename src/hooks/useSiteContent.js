import { useState, useEffect, useCallback } from 'react'
import { loadSiteContent, saveSiteContent, defaultSiteContent } from '../lib/db'

export function useSiteContent() {
  const [content, setContent] = useState(defaultSiteContent)

  useEffect(() => {
    let active = true
    loadSiteContent().then((c) => {
      if (active) setContent(c)
    })
    return () => {
      active = false
    }
  }, [])

  const updateContent = useCallback(
    async (updates) => {
      const next = { ...content, ...updates }
      setContent(next)
      await saveSiteContent(next)
    },
    [content]
  )

  return { content, updateContent }
}
