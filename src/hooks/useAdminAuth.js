import { useState, useCallback } from 'react'
import { verifyCredentials, AUTH_SESSION_KEY } from '../lib/auth'

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_SESSION_KEY) === 'true'
  )

  const login = useCallback((username, password) => {
    if (verifyCredentials(username, password)) {
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true')
      setIsAuthenticated(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(AUTH_SESSION_KEY)
    setIsAuthenticated(false)
  }, [])

  return { isAuthenticated, login, logout }
}
