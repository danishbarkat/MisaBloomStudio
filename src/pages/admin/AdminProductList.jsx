import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { useProducts } from '../../hooks/useProducts'
import { useObjectUrl } from '../../hooks/useObjectUrl'
import './Admin.css'

function AdminProductThumb({ product }) {
  const firstBlobUrl = useObjectUrl(product.imageBlobs?.[0])
  const src = product.images?.[0] || firstBlobUrl || null
  return <img src={src} alt={product.name} className="admin-product-thumb" />
}

export default function AdminProductList() {
  const { products, loading, deleteProduct } = useProducts()
  const [confirmId, setConfirmId] = useState(null)

  function handleDeleteClick(id) {
    if (confirmId === id) {
      deleteProduct(id)
      setConfirmId(null)
    } else {
      setConfirmId(id)
    }
  }

  return (
    <AdminLayout title="Products">
      <div className="admin-toolbar">
        <Link to="/admin/products/new" className="btn btn-primary">+ Add Product</Link>
      </div>
      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="admin-product-grid">
          {products.map((product) => (
            <div key={product.id} className="admin-product-card">
              <AdminProductThumb product={product} />
              <div className="admin-product-info">
                <h3>{product.name}</h3>
                <span className="admin-product-category">{product.category}</span>
              </div>
              <div className="admin-product-actions">
                <Link to={`/admin/products/${product.id}`} className="btn btn-outline btn-sm">Edit</Link>
                <button className="btn btn-sm admin-btn-delete" onClick={() => handleDeleteClick(product.id)}>
                  {confirmId === product.id ? 'Confirm delete?' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}
