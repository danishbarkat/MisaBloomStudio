import { Link } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import './Admin.css'

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="admin-dashboard-cards">
        <Link to="/admin/products" className="admin-dashboard-card">
          <h2>Manage Products</h2>
          <p>Add, edit, or remove products — including photos and videos.</p>
        </Link>
        <Link to="/admin/content" className="admin-dashboard-card">
          <h2>Edit Site Content</h2>
          <p>Update the Home, About, Contact, and Footer text.</p>
        </Link>
      </div>
    </AdminLayout>
  )
}
