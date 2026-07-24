import { Link, useParams, Navigate } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { useObjectUrl } from '../hooks/useObjectUrl'
import { categoryLabels, formatCategoryLabel } from '../data/products'
import WhatsAppButton from '../components/WhatsAppButton'
import Reveal from '../components/Reveal'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const { products, loading } = useProducts()
  const product = products.find((p) => p.id === id)

  const imageBlobUrl = useObjectUrl(product?.imageBlob)
  const videoBlobUrl = useObjectUrl(product?.videoBlob)

  if (loading) {
    return <div className="section container">Loading…</div>
  }

  if (!product) {
    return <Navigate to="/shop" replace />
  }

  const imageSrc = product.imageBlob ? imageBlobUrl : product.image
  const badgeLabel = categoryLabels[product.category] || formatCategoryLabel(product.category)
  const colors = product.colors || []

  return (
    <div className="product-detail section container">
      <Link to="/shop" className="product-detail-back">&larr; Back to Shop</Link>

      <Reveal className="product-detail-grid">
        <div className="product-detail-media">
          <span className="product-detail-badge">{badgeLabel}</span>
          {imageSrc && <img src={imageSrc} alt={product.name} className="product-detail-image" />}
          {videoBlobUrl && (
            <video src={videoBlobUrl} controls className="product-detail-video" />
          )}
        </div>

        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-detail-description">{product.description}</p>

          {colors.length > 0 && (
            <div className="product-detail-section">
              <h2>Available Colors</h2>
              <div className="product-detail-colors">
                {colors.map((color) => (
                  <span key={color} className="product-detail-color-tag">{color}</span>
                ))}
              </div>
            </div>
          )}

          {product.sizeGuide && (
            <div className="product-detail-section">
              <h2>Size Guide</h2>
              <p className="product-detail-size-guide">{product.sizeGuide}</p>
            </div>
          )}

          <WhatsAppButton label="Order via WhatsApp" className="btn btn-whatsapp product-detail-cta" />
        </div>
      </Reveal>
    </div>
  )
}
