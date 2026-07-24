import { useEffect, useState } from 'react'

const RECENT_KEY = 'misabloom-recently-viewed'
const MAX_STORED = 8

export function useRecentlyViewed(currentId) {
  const [recentIds, setRecentIds] = useState([])

  useEffect(() => {
    if (!currentId) return

    let stored = []
    try {
      stored = JSON.parse(localStorage.getItem(RECENT_KEY)) || []
    } catch {
      stored = []
    }

    const others = stored.filter((id) => id !== currentId)
    setRecentIds(others)

    const next = [currentId, ...others].slice(0, MAX_STORED)
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  }, [currentId])

  return recentIds
}
