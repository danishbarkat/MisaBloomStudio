import { Link, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'
import './AdminLayout.css'

export default function AdminLayout({ title, children }) {
  const { logout } = useAdminAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="admin-page">
      <header className="admin-topbar">
        <Link to="/admin" className="admin-brand">MisaBloom Admin</Link>
        <nav className="admin-nav">
          <Link to="/admin/products">Products</Link>
          <Link to="/admin/content">Site Content</Link>
          <Link to="/" target="_blank" rel="noopener noreferrer">View Site ↗</Link>
        </nav>
        <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
      </header>
      <main className="admin-main container">
        {title && <h1 className="admin-page-title">{title}</h1>}
        {children}
      </main>
    </div>
  )
}
