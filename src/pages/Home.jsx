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

const icons = {
  heart: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 20s-7-4.35-9.5-8.5C1 8 2.5 4.5 6 4.5c2 0 3.5 1.2 4 2.5.5-1.3 2-2.5 4-2.5 3.5 0 5 3.5 3.5 7C19 15.65 12 20 12 20z" />
    </svg>
  ),
  calendar: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  ),
  palette: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1-2s-.5-2 1-2h1a4 4 0 0 0 4-4 8 8 0 0 0-7-10z" />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="10" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M21 11.5a8.4 8.4 0 0 1-8.6 8.4 8.9 8.9 0 0 1-3.5-.7L3 20l1-5.5A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  ),
  truck: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="1" y="7" width="13" height="10" rx="1.5" />
      <path d="M14 10h4l4 3.5V17h-8z" />
      <circle cx="6" cy="19" r="1.6" />
      <circle cx="17.5" cy="19" r="1.6" />
    </svg>
  ),
}

const trustItems = [
  { icon: 'heart', label: 'Handmade Quality' },
  { icon: 'calendar', label: 'Made to Order' },
  { icon: 'palette', label: 'Custom Colors' },
  { icon: 'chat', label: 'WhatsApp Support' },
]

const whyChooseItems = [
  { icon: 'heart', title: 'Handmade with Care', text: 'Every piece is crocheted by hand — never mass-produced.' },
  { icon: 'calendar', title: 'Made to Order', text: 'Colors and sizes made just for you, every time.' },
  { icon: 'chat', title: 'Easy WhatsApp Ordering', text: 'Chat, confirm, done — no complicated checkout.' },
  { icon: 'truck', title: 'Delivered With Care', text: 'Carefully packed and delivered safely to your door.' },
]

export default function Home() {
  const { products } = useProducts()
  const { content } = useSiteContent()
  const featured = featuredIds.map((id) => products.find((p) => p.id === id)).filter(Boolean)
  const displayFeatured = featured.length ? featured : products.slice(0, 4)

  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1
    return acc
  }, {})

  const spotlight = products.find((p) => p.id === 'rose-bouquet') || products[0]

  return (
    <div className="home">
      <section className="hero-split">
        <div className="container hero-split-inner">
          <Reveal className="hero-split-text">
            <span className="hero-eyebrow">✿ Handmade in Pakistan ✿</span>
            <h1>{content.heroTitle}</h1>
            <p>{content.heroSubtitle}</p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">Explore Shop</Link>
              <WhatsAppButton label="Chat on WhatsApp" />
            </div>
            <div className="hero-trust-row">
              {trustItems.map((item) => (
                <div key={item.label} className="hero-trust-item">
                  <span className="hero-trust-icon">{icons[item.icon]}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="hero-split-media" delay={120}>
            <div className="hero-split-blob" aria-hidden="true" />
            <img src="/bouquet flower.jpeg" alt="Handmade crochet rose bouquet" />
          </Reveal>
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-bar-inner">
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Handmade With Love</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">4+</span>
            <span className="stat-label">Product Categories</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">1-on-1</span>
            <span className="stat-label">Custom Orders</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">Fast</span>
            <span className="stat-label">WhatsApp Response</span>
          </div>
        </div>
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
                  <span className="category-card-count">
                    {categoryCounts[cat.key] || 0} Design{(categoryCounts[cat.key] || 0) === 1 ? '' : 's'}
                  </span>
                  <span className="category-card-label">{cat.label}</span>
                  <span className="category-card-arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {spotlight && (
        <section className="section section-alt">
          <div className="container">
            <Reveal className="spotlight-banner">
              <div className="spotlight-media">
                <img
                  src={spotlight.images?.[0] || spotlight.image}
                  alt={spotlight.name}
                />
                <svg className="spotlight-yarn-deco" viewBox="0 0 120 120" width="88" height="88" aria-hidden="true">
                  <path
                    d="M6 46 Q 26 10, 54 28 T 100 16"
                    fill="none"
                    stroke="var(--color-gold)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="88" cy="86" r="20" fill="none" stroke="var(--color-rose)" strokeWidth="3" />
                  <circle cx="88" cy="86" r="13" fill="none" stroke="var(--color-rose-dark)" strokeWidth="2" />
                  <path
                    d="M76 74 Q88 86 100 74 M74 92 Q88 88 102 96 M78 100 Q88 84 98 78"
                    fill="none"
                    stroke="var(--color-rose)"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>
              <div className="spotlight-info">
                <span className="spotlight-badge">Fan Favourite</span>
                <h2>A Bouquet That Never Fades.</h2>
                <p>Hand-crocheted rose bouquets, wrapped and ribboned — a gift that lasts far longer than fresh flowers.</p>
                <Link to={`/shop/${spotlight.id}`} className="btn btn-primary btn-no-shine">
                  View Details
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="section">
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

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Why MisaBloom</span>
            <h2 className="section-title">Why Choose Us</h2>
            <SectionDivider />
          </Reveal>
          <div className="why-choose-grid">
            {whyChooseItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 80} className="why-choose-card">
                <span className="why-choose-icon">{icons[item.icon]}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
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

      <section className="section cta-banner">
        <div className="container cta-banner-inner">
          <Reveal>
            <h2>Ready to Order Something Beautiful?</h2>
            <p>Message us on WhatsApp — tell us the colors, sizes, and design you have in mind.</p>
            <WhatsAppButton label="Chat on WhatsApp" className="btn btn-whatsapp cta-banner-btn" />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
