import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import WhatsAppButton from '../components/WhatsAppButton'
import { INSTAGRAM_URL } from '../data/constants'
import './Home.css'

const categories = [
  { key: 'bouquets', label: 'Bouquets', image: '/bouquet flower.jpeg' },
  { key: 'bags', label: 'Bags', image: '/RED ROSE BAG.png' },
  { key: 'quran-covers', label: 'Quran Covers', image: '/Quran Cover Kaba.png' },
  { key: 'gajra', label: 'Gajra', image: '/Gajray.png' },
]

const featured = products.filter((p) =>
  ['rose-bouquet', 'red-rose-bag', 'khizra-quran-cover', 'gajra'].includes(p.id)
)

export default function Home() {
  return (
    <div className="home">
      <section className="hero" style={{ backgroundImage: "url('/bouquet flower.jpeg')" }}>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <h1>Blooming beauty, one stitch at a time.</h1>
          <p>Handmade crochet bouquets, bags, gajra and Quran covers — made with love in every stitch.</p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Explore Shop</Link>
            <WhatsAppButton label="Chat on WhatsApp" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Every piece is handmade to order — pick a category to begin.</p>
          <div className="category-grid">
            {categories.map((cat) => (
              <Link key={cat.key} to={`/shop?category=${cat.key}`} className="category-card">
                <img src={cat.image} alt={cat.label} />
                <span>{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Featured Pieces</h2>
          <p className="section-subtitle">A few favourites from the studio.</p>
          <div className="product-grid">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="section insta-teaser">
        <div className="container">
          <h2 className="section-title">Follow the Journey</h2>
          <div className="insta-grid">
            <img src="/rose bucket insta.png" alt="MisaBloom Instagram" />
            <img src="/Brown Mecrame bag.png" alt="MisaBloom Instagram" />
            <img src="/Mecrsme Bag.png" alt="MisaBloom Instagram" />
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
