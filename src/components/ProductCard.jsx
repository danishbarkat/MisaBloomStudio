import { Link } from 'react-router-dom'
import { categoryLabels, formatCategoryLabel } from '../data/products'
import { useObjectUrl } from '../hooks/useObjectUrl'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const blobUrl = useObjectUrl(product.imageBlob)
  const src = product.imageBlob ? blobUrl : product.image
  const badgeLabel = categoryLabels[product.category] || formatCategoryLabel(product.category)

  return (
    <div className="product-card">
      <div className="product-card-image">
        <span className="product-card-badge">{badgeLabel}</span>
        {src && <img src={src} alt={product.name} loading="lazy" />}
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <Link to={`/shop/${product.id}`} className="btn btn-primary product-card-btn">
          View Details
        </Link>
      </div>
    </div>
  )
}
