import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { filterProductsByCategory, formatCategoryLabel } from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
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
    return [{ key: 'all', label: 'All pieces' }, ...categories.map((c) => ({ key: c, label: formatCategoryLabel(c) }))]
  }, [products])

  const visible = filterProductsByCategory(products, active)
  const activeLabel = tabs.find((tab) => tab.key === active)?.label || 'Collection'

  return (
    <div className="shop-page">
      <div className="shop-intro shell">
        <p className="shop-breadcrumb">Home <span>›</span> Shop <span>›</span> {activeLabel}</p>
        <p className="section-kicker">HANDCRAFTED FOR KEEPING</p>
        <h1>{activeLabel}</h1>
        <p>Explore our handmade crochet pieces—each one made with care, colour and character.</p>
      </div>

      <div className="shop-catalog shell">
        <aside className="shop-sidebar">
          <p className="sidebar-label">SHOP BY CATEGORY</p>
          <div className="shop-tabs">
            {tabs.map((tab) => (
              <button key={tab.key} className={`shop-tab ${active === tab.key ? 'active' : ''}`} onClick={() => setActive(tab.key)}>
                <span>{tab.label}</span><small>{tab.key === 'all' ? products.length : products.filter((product) => product.category === tab.key).length}</small>
              </button>
            ))}
          </div>
          <div className="sidebar-note"><span>✦</span><p>Made to order<br /><small>Ask us for custom colours.</small></p></div>
        </aside>

        <section className="catalog-content">
          <div className="catalog-toolbar"><p><b>{visible.length}</b> pieces available</p><span>Handmade collection <i>▦</i></span></div>
          {visible.length ? <div className="catalog-grid">
            {visible.map((product, index) => <Reveal key={product.id} delay={(index % 3) * 70}><ProductCard product={product} /></Reveal>)}
          </div> : <div className="empty-catalog"><p>No pieces in this category yet.</p><button className="shop-tab active" onClick={() => setActive('all')}>See all pieces</button></div>}
        </section>
      </div>
    </div>
  )
}
