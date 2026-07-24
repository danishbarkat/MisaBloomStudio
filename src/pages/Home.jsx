import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import WhatsAppButton from '../components/WhatsAppButton'
import Reveal from '../components/Reveal'
import SectionDivider from '../components/SectionDivider'
import { useProducts } from '../hooks/useProducts'
import { useSiteContent } from '../hooks/useSiteContent'
import { INSTAGRAM_URL } from '../data/constants'
import './Home.css'

const categories = [
  { key: 'bouquets', label: 'Bouquets', image: '/bouquet flower.jpeg' },
  { key: 'bags', label: 'Bags', image: '/RED ROSE BAG.png' },
  { key: 'quran-covers', label: 'Quran Covers', image: '/Quran Cover Kaba.png' },
  { key: 'gajra', label: 'Gajra', image: '/Gajray.png' },
]

const featuredIds = ['rose-bouquet', 'red-rose-bag', 'khizra-quran-cover', 'gajra']

export default function Home() {
  const { products } = useProducts()
  const { content } = useSiteContent()
  const featured = featuredIds.map((id) => products.find((p) => p.id === id)).filter(Boolean)
  const displayFeatured = featured.length ? featured : products.slice(0, 4)

  return (
    <div className="home">
      <section className="hero" style={{ backgroundImage: "url('/bouquet flower.jpeg')" }}>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="hero-eyebrow">✿ Handmade in Pakistan ✿</span>
          <h1>{content.heroTitle}</h1>
          <p>{content.heroSubtitle}</p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Explore Shop</Link>
            <WhatsAppButton label="Chat on WhatsApp" />
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true" />
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Our Craft</span>
            <h2 className="section-title">Shop by Category</h2>
            <SectionDivider />
            <p className="section-subtitle">Every piece is handmade to order — pick a category to begin.</p>
          </Reveal>
          <div className="category-grid">
            {categories.map((cat, i) => (
              <Reveal key={cat.key} delay={i * 80}>
                <Link to={`/shop?category=${cat.key}`} className="category-card">
                  <img src={cat.image} alt={cat.label} />
                  <span className="category-card-overlay" />
                  <span className="category-card-label">{cat.label}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Fan Favourites</span>
            <h2 className="section-title">Featured Pieces</h2>
            <SectionDivider />
            <p className="section-subtitle">A few favourites from the studio.</p>
          </Reveal>
          <div className="product-grid">
            {displayFeatured.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section insta-teaser">
        <div className="container">
          <Reveal>
            <span className="eyebrow">@misa.bloomstudio</span>
            <h2 className="section-title">Follow the Journey</h2>
            <SectionDivider />
          </Reveal>
          <div className="insta-grid">
            {['/rose bucket insta.png', '/Brown Mecrame bag.png', '/Mecrsme Bag.png'].map((src, i) => (
              <Reveal key={src} delay={i * 80} className="insta-grid-item">
                <img src={src} alt="MisaBloom Instagram" />
              </Reveal>
            ))}
          </div>
          <div className="insta-teaser-cta">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Follow @misa.bloomstudio
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
