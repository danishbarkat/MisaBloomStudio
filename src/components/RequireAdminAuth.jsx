import { Navigate } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'

export default function RequireAdminAuth({ children }) {
  const { isAuthenticated, loading } = useAdminAuth()
  if (loading) return null
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />
  return children
}
