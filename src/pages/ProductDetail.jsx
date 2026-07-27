import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { useObjectUrls } from '../hooks/useObjectUrls'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { categoryLabels, formatCategoryLabel } from '../data/products'
import WhatsAppButton from '../components/WhatsAppButton'
import ProductCard from '../components/ProductCard'
import StarRating from '../components/StarRating'
import Reveal from '../components/Reveal'
import SectionDivider from '../components/SectionDivider'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const { products, loading } = useProducts()
  const product = products.find((p) => p.id === id)

  const imageBlobUrls = useObjectUrls(product?.imageBlobs)
  const videoBlobUrls = useObjectUrls(product?.videoBlobs)
  const recentIds = useRecentlyViewed(product?.id)

  const [activeIndex, setActiveIndex] = useState(0)
  const [zooming, setZooming] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 })

  function handleImageMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  if (loading) {
    return <div className="section container">Loading…</div>
  }

  if (!product) {
    return <Navigate to="/shop" replace />
  }

  const galleryImages = [...(product.images || []), ...imageBlobUrls]
  const activeImage = galleryImages[activeIndex] || galleryImages[0]
  const badgeLabel = categoryLabels[product.category] || formatCategoryLabel(product.category)
  const colors = product.colors || []

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4)

  const recentlyViewedProducts = recentIds
    .map((rid) => products.find((p) => p.id === rid))
    .filter(Boolean)
    .slice(0, 4)

  return (
    <div className="product-detail section container">
      <Link to="/shop" className="product-detail-back">&larr; Back to Shop</Link>

      <Reveal className="product-detail-grid">
        <div className="product-detail-media">
          <span className="product-detail-badge">{badgeLabel}</span>
          {activeImage && (
            <div
              className="product-detail-image-wrap"
              onMouseEnter={() => setZooming(true)}
              onMouseLeave={() => setZooming(false)}
              onMouseMove={handleImageMouseMove}
            >
              <img src={activeImage} alt={product.name} className="product-detail-image" />
              <div
                className={`product-detail-zoom-overlay ${zooming ? 'active' : ''}`}
                style={{
                  backgroundImage: `url("${activeImage}")`,
                  backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                }}
                aria-hidden="true"
              />
            </div>
          )}
          {galleryImages.length > 1 && (
            <div className="product-detail-thumbs">
              {galleryImages.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  className={`product-detail-thumb ${i === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
          {videoBlobUrls.length > 0 && (
            <div className="product-detail-videos">
              {videoBlobUrls.map((src) => (
                <video key={src} src={src} controls className="product-detail-video" />
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} className="product-detail-rating" />
          <p className="product-detail-description">{product.description}</p>

          {colors.length > 0 && (
            <div className="product-detail-section">
              <h2>Available Colors</h2>
              <div className="product-detail-colors">
                {colors.map((color, i) => (
                  <span key={`${color.name}-${i}`} className="product-detail-color-swatch">
                    <span className="product-detail-color-dot" style={{ background: color.hex }} />
                    {color.name}
                  </span>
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

      {relatedProducts.length > 0 && (
        <section className="product-detail-related">
          <Reveal>
            <span className="eyebrow">You Might Also Like</span>
            <h2 className="section-title">Related Products</h2>
            <SectionDivider />
          </Reveal>
          <div className="product-grid">
            {relatedProducts.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {recentlyViewedProducts.length > 0 && (
        <section className="product-detail-related">
          <Reveal>
            <span className="eyebrow">Recently Viewed</span>
            <h2 className="section-title">Last Viewed</h2>
            <SectionDivider />
          </Reveal>
          <div className="product-grid">
            {recentlyViewedProducts.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
