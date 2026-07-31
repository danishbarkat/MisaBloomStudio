import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { useObjectUrls } from '../hooks/useObjectUrls'
import './Home.css'

const brandTiles = [
  { title: 'Crochet Bouquets', image: '/bouquet flower.jpeg', className: 'brand-main', href: '/shop?category=bouquets' },
  { title: 'Macramé Bags', image: '/Brown Mecrame bag.png', className: 'brand-bag', href: '/shop?category=bags' },
  { title: 'Quran Covers', image: '/Khizra Quran Cover.png', className: 'brand-cover', href: '/shop?category=quran-covers' },
  { title: 'Everlasting Gajra', image: '/Gajray.png', className: 'brand-gajra', href: '/shop?category=gajra' },
]

const heroSlides = [
  { eyebrow: 'HANDMADE WITH LOVE', title: <>Beautiful things,<br />made to last.</>, description: 'Thoughtful crochet gifts for every occasion.', image: '/banner.png', href: '/shop' },
  { eyebrow: 'CROCHET BOUQUETS', title: <>Flowers that<br />never fade.</>, description: 'A keepsake bouquet, handmade one stitch at a time.', image: '/bouquet flower.jpeg', href: '/shop?category=bouquets' },
  { eyebrow: 'HANDMADE BAGS', title: <>Carry a little<br />craftsmanship.</>, description: 'Statement bags made to brighten everyday moments.', image: '/RED ROSE BAG.png', href: '/shop?category=bags' },
  { eyebrow: 'QURAN COVERS', title: <>Made with<br />meaning.</>, description: 'Beautiful handcrafted covers for treasured pages.', image: '/Khizra Quran Cover.png', href: '/shop?category=quran-covers' },
  { eyebrow: 'EVERLASTING GAJRA', title: <>Little blooms,<br />lasting joy.</>, description: 'Soft, colourful crochet florals made for celebrations.', image: '/Gajray.png', href: '/shop?category=gajra' },
]

function ShopTile({ title, image, className, href }) {
  return (
    <Link to={href} className={`brand-tile ${className}`}>
      <img src={image} alt={title} />
      <div className="brand-tile-copy"><h3>{title}</h3><span>Shop now</span></div>
    </Link>
  )
}

function CategorySlide({ category, product }) {
  const blobUrls = useObjectUrls(product.imageBlobs || [])
  const image = blobUrls[0] || product.images?.[0] || product.image
  const label = category.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')

  return <Link to={`/shop?category=${encodeURIComponent(category)}`}><img src={image} alt={label} /><span>{label}</span></Link>
}

export default function Home() {
  const { products } = useProducts()
  const [activeSlide, setActiveSlide] = useState(0)
  const [categoryPaused, setCategoryPaused] = useState(false)
  const [categoryPosition, setCategoryPosition] = useState(0)
  const categoryTrackRef = useRef(null)
  const featured = products.slice(0, 3)
  const spotlight = products.find((p) => p.id === 'red-rose-bag') || products[0]
  const slide = heroSlides[activeSlide]
  const categoryGroups = useMemo(() => {
    const firstProductByCategory = new Map()
    products.forEach((product) => {
      if (product.category && !firstProductByCategory.has(product.category)) firstProductByCategory.set(product.category, product)
    })
    return Array.from(firstProductByCategory, ([category, product]) => ({ category, product }))
  }, [products])
  const categoryStopCount = Math.max(1, categoryGroups.length - 3)

  useEffect(() => {
    setCategoryPosition((current) => Math.min(current, categoryStopCount - 1))
  }, [categoryStopCount])

  useEffect(() => {
    const sliderTimer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 4800)
    return () => window.clearInterval(sliderTimer)
  }, [])

  useEffect(() => {
    if (categoryPaused || categoryGroups.length <= 4) return undefined
    const carouselTimer = window.setInterval(() => {
      const track = categoryTrackRef.current
      const card = track?.firstElementChild
      if (!track || !card) return
      const gap = Number.parseFloat(window.getComputedStyle(track).gap) || 0
      const nextStep = card.getBoundingClientRect().width + gap
      const nextPosition = categoryPosition >= categoryStopCount - 1 ? 0 : categoryPosition + 1
      track.scrollTo({ left: nextStep * nextPosition, behavior: 'smooth' })
      setCategoryPosition(nextPosition)
    }, 3500)
    return () => window.clearInterval(carouselTimer)
  }, [categoryGroups.length, categoryPaused, categoryPosition, categoryStopCount])

  function moveCategoryCarousel(position) {
    const track = categoryTrackRef.current
    const card = track?.firstElementChild
    if (!track || !card) return
    const gap = Number.parseFloat(window.getComputedStyle(track).gap) || 0
    track.scrollTo({ left: (card.getBoundingClientRect().width + gap) * position, behavior: 'smooth' })
    setCategoryPosition(position)
  }

  return (
    <div className="reference-home">
      <section className="reference-hero">
        <img key={slide.image} className="hero-slide-image" src={slide.image} alt="MisaBloom handmade collection" />
        <div className="hero-shade" />
        <div className="hero-message">
          <p>{slide.eyebrow}</p>
          <h1>{slide.title}</h1>
          <span>{slide.description}</span>
          <Link to={slide.href} className="lime-button">Shop now</Link>
        </div>
        <div className="hero-dots" aria-label="Collection slides">{heroSlides.map((heroSlide, index) => <button key={heroSlide.eyebrow} className={index === activeSlide ? 'active' : ''} onClick={() => setActiveSlide(index)} aria-label={`Show ${heroSlide.eyebrow}`}/>)}</div>
      </section>

      <section className="quick-benefits shell">
        <div className="benefit-card"><b><svg viewBox="0 0 24 24"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /></svg></b><span>Handmade with care<small>Made specially for you</small></span></div>
        <div className="benefit-card"><b><svg viewBox="0 0 24 24"><path d="M12 20V4M6 9h12M7.5 20h9M8 4c0 2.7-1.2 4.3-3 5M16 4c0 2.7 1.2 4.3 3 5" /><path d="M12 14c-3.2 0-5.3 1.5-5.3 3.5 0 1.2 1 2.5 2.7 2.5h5.2c1.7 0 2.7-1.3 2.7-2.5 0-2-2.1-3.5-5.3-3.5Z" /></svg></b><span>Custom orders<small>Choose your favourite colours</small></span></div>
        <div className="benefit-card"><b><svg viewBox="0 0 24 24"><path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" /><path d="M8.5 11.7h.01M12 11.7h.01M15.5 11.7h.01" /></svg></b><span>Easy ordering<small>Chat with us on WhatsApp</small></span></div>
        <div className="benefit-card"><b><svg viewBox="0 0 24 24"><path d="M3 6h12v10H3zM15 10h3l3 3v3h-6zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></svg></b><span>Nationwide delivery<small>Carefully packed for you</small></span></div>
      </section>

      <section className="shop-section shell">
        <p className="section-kicker">DISCOVER THE COLLECTION</p><h2>Shop by style</h2>
        <div className="brand-grid">{brandTiles.map((tile) => <ShopTile key={tile.title} {...tile} />)}</div>
        <Link className="all-link" to="/shop">View all pieces <span>→</span></Link>
      </section>

      <section className="shop-section shell category-section">
        <p className="section-kicker">FIND SOMETHING SPECIAL</p><h2>Shop by category</h2>
        <div className="category-carousel" onMouseEnter={() => setCategoryPaused(true)} onMouseLeave={() => setCategoryPaused(false)} onTouchStart={() => setCategoryPaused(true)} onTouchEnd={() => setCategoryPaused(false)}>
          <div className="reference-categories" ref={categoryTrackRef} onScroll={(event) => {
            const card = event.currentTarget.firstElementChild
            if (!card) return
            const gap = Number.parseFloat(window.getComputedStyle(event.currentTarget).gap) || 0
            const position = Math.round(event.currentTarget.scrollLeft / (card.getBoundingClientRect().width + gap))
            setCategoryPosition(Math.min(Math.max(0, position), categoryStopCount - 1))
          }}>
            {categoryGroups.map(({ category, product }) => <CategorySlide key={category} category={category} product={product} />)}
          </div>
          <div className="category-dots" aria-label="Category carousel navigation">{Array.from({ length: categoryStopCount }, (_, index) => <button key={index} onClick={() => moveCategoryCarousel(index)} className={index === categoryPosition ? 'active' : ''} aria-label={`Show category group ${index + 1}`} />)}</div>
        </div>
      </section>

      {spotlight && <section className="product-focus shell">
        <div className="focus-thumb-list"><img src="/RED ROSE BAG.png" alt="Red rose crochet bag" /><img src="/Mecrsme Bag.png" alt="Navy crochet bag" /></div>
        <div className="focus-image"><img src="/RED ROSE BAG.png" alt={spotlight.name} /></div>
        <div className="focus-details"><p className="section-kicker">FEATURED PIECE</p><h2>{spotlight.name}</h2><div className="stars">★★★★★</div><p>{spotlight.description}</p><span className="focus-price">Made to order</span><Link to={`/shop/${spotlight.id}`} className="lime-button">View details</Link></div>
      </section>}

      <section className="offer-section shell">
        <p className="section-kicker">A LITTLE EXTRA LOVE</p><h2>Featured collection</h2>
        <div className="offer-grid">
          <Link to="/shop?category=bouquets" className="offer-banner"><img src="/banner_image.png" alt="Crochet workspace" /><div><em>Made for keepsakes</em><b>Featured<br />Collection</b><span>Explore the edit →</span></div></Link>
          {featured.map((product) => <Link to={`/shop/${product.id}`} className="mini-product" key={product.id}><img src={product.images?.[0] || product.image} alt={product.name} /><div><b>{product.name}</b><span>View details</span></div></Link>)}
        </div>
      </section>

      <section className="story-section shell">
        <div className="story-copy"><p className="section-kicker">THE MISABLOOM STORY</p><h2>Made slowly,<br />given joyfully.</h2><p>Every MisaBloom creation is carefully handcrafted, so your gift becomes a keepsake instead of a moment.</p><Link className="lime-button" to="/about">Our story</Link></div>
        <img src="/banner.png" alt="Yarn and handmade crochet materials" />
      </section>

      <blockquote>“When hope seems distant, seek solace in the embrace of your child.<br />Their little hands fill our lives with joy.”</blockquote>

      <section className="shop-section shell journal-section"><p className="section-kicker">FROM THE STUDIO</p><h2>Our journal</h2><div className="journal-grid">{['How to care for crochet keepsakes', 'Thoughtful handmade gift ideas', 'The little joy of slow making'].map((title, index) => <article key={title}><div className={`journal-image journal-${index}`} /><h3>{title}</h3><p>A small note from our studio, made for gifting and keeping.</p><Link to="/about">Read more →</Link></article>)}</div></section>
    </div>
  )
}
