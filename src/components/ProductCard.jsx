import { categoryLabels, formatCategoryLabel } from '../data/products'
import { useObjectUrl } from '../hooks/useObjectUrl'
import WhatsAppButton from './WhatsAppButton'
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
        <WhatsAppButton label="Order via WhatsApp" className="btn btn-whatsapp btn-sm product-card-btn" />
      </div>
    </div>
  )
}
