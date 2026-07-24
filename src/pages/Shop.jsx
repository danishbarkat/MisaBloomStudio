import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { filterProductsByCategory, formatCategoryLabel } from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionDivider from '../components/SectionDivider'
import './Shop.css'

export default function Shop() {
  const { products } = useProducts()
  const [searchParams] = useSearchParams()
  const [active, setActive] = useState(searchParams.get('category') || 'all')

  useEffect(() => {
    const fromUrl = searchParams.get('category')
    if (fromUrl) setActive(fromUrl)
  }, [searchParams])

  const tabs = useMemo(() => {
    const categories = Array.from(new Set(products.map((p) => p.category)))
    return [{ key: 'all', label: 'All' }, ...categories.map((c) => ({ key: c, label: formatCategoryLabel(c) }))]
  }, [products])

  const visible = filterProductsByCategory(products, active)

  return (
    <div className="shop-page container section">
      <Reveal>
        <span className="eyebrow">The Collection</span>
        <h1 className="section-title">Our Handmade Collection</h1>
        <SectionDivider />
        <p className="section-subtitle">Every piece is made to order — message us on WhatsApp to discuss color, size and price.</p>
      </Reveal>

      <div className="shop-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`shop-tab ${active === tab.key ? 'active' : ''}`}
            onClick={() => setActive(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {visible.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 80}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </div>
  )
}
