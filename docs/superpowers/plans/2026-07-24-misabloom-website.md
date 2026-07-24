# MisaBloom Studio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 4-page (Home/Shop/About/Contact) React + Vite marketing site for MisaBloom Studio, a handmade crochet business, with a "Warm Boho Cottage" visual design, using existing images in `public/`, and routing every purchase-intent action to WhatsApp/Instagram instead of a cart.

**Architecture:** Vite scaffolds the React app at the repo root (`D:\misabloom`), reusing the existing `public/` folder as-is. React Router handles the 4 routes. A single `src/data/products.js` holds product data and one pure helper (`filterProductsByCategory`) that is the only piece of logic worth unit-testing — everything else is presentational JSX + CSS. Shared `Header`/`Footer` wrap all pages via a layout in `App.jsx`.

**Tech Stack:** React 18, Vite, react-router-dom, Vitest + @testing-library/react (for the one logic unit), plain CSS with CSS custom properties for the design tokens.

---

## File Structure

```
D:\misabloom\
  public/                         # existing images + logo (untouched)
  src/
    main.jsx                      # React entry point
    App.jsx                       # Router + shared layout (Header/Footer outlet)
    index.css                     # design tokens (colors/fonts), resets, shared utility classes
    data/
      products.js                 # product list + filterProductsByCategory()
      products.test.js            # unit test for filterProductsByCategory
    components/
      Header.jsx / Header.css
      Footer.jsx / Footer.css
      ProductCard.jsx / ProductCard.css
      WhatsAppButton.jsx          # tiny reusable link component (keeps the wa.me URL in one place)
    pages/
      Home.jsx / Home.css
      Shop.jsx / Shop.css
      About.jsx / About.css
      Contact.jsx / Contact.css
  index.html
  package.json
  vite.config.js
```

**Constants used everywhere (define once, import elsewhere):**
- `WHATSAPP_URL = "https://wa.me/message/YHGHN7NUWIHYL1"`
- `INSTAGRAM_URL = "https://www.instagram.com/misa.bloomstudio?utm_source=qr&igsh=MzA0OWFxMnAxYW1k"`

Both live in `src/data/constants.js` so no page hardcodes the raw string.

---

## Task 1: Scaffold the Vite React project

**Files:** Create `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`

- [ ] **Step 1: Scaffold with Vite**

Run: `npm create vite@latest . -- --template react` (in `D:\misabloom`, choosing "Ignore files and continue" if it warns the directory isn't empty since `public/` and `docs/` already exist)

- [ ] **Step 2: Install dependencies**

Run: `npm install && npm install react-router-dom`

- [ ] **Step 3: Install test tooling**

Run: `npm install -D vitest @testing-library/react @testing-library/jsdom jsdom`

- [ ] **Step 4: Add test script to `package.json`**

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "vitest run"
}
```

- [ ] **Step 5: Configure Vitest in `vite.config.js`**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
})
```

- [ ] **Step 6: Verify dev server boots**

Run: `npm run dev` then stop it (Ctrl+C) once you see the local URL print with no errors.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json vite.config.js index.html src/ .gitignore
git commit -m "chore: scaffold Vite React project"
```

---

## Task 2: Constants, product data, and the one unit test

**Files:**
- Create: `src/data/constants.js`
- Create: `src/data/products.js`
- Test: `src/data/products.test.js`

- [ ] **Step 1: Write the failing test**

```js
// src/data/products.test.js
import { describe, it, expect } from 'vitest'
import { products, filterProductsByCategory } from './products'

describe('filterProductsByCategory', () => {
  it('returns all products when category is "all"', () => {
    expect(filterProductsByCategory(products, 'all')).toEqual(products)
  })

  it('returns only products matching the given category', () => {
    const result = filterProductsByCategory(products, 'bags')
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((p) => p.category === 'bags')).toBe(true)
  })

  it('returns an empty array for a category with no matches', () => {
    expect(filterProductsByCategory(products, 'nonexistent')).toEqual([])
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test`
Expected: FAIL — `products.js` does not exist yet.

- [ ] **Step 3: Write `src/data/constants.js`**

```js
export const WHATSAPP_URL = 'https://wa.me/message/YHGHN7NUWIHYL1'
export const INSTAGRAM_URL =
  'https://www.instagram.com/misa.bloomstudio?utm_source=qr&igsh=MzA0OWFxMnAxYW1k'
```

- [ ] **Step 4: Write `src/data/products.js`**

```js
export const products = [
  {
    id: 'rose-bouquet',
    name: 'Crochet Rose Bouquet',
    category: 'bouquets',
    image: '/bouquet flower.jpeg',
    description: 'A handmade bouquet of crochet roses, wrapped and ribboned — a keepsake that never wilts.',
  },
  {
    id: 'red-rose-bunch',
    name: 'Red Rose Bunch',
    category: 'bouquets',
    image: '/rose bucket insta.png',
    description: 'A full bunch of deep red crochet roses on a matching doily base, handmade with love.',
  },
  {
    id: 'gajra',
    name: 'Crochet Gajra',
    category: 'gajra',
    image: '/Gajray.png',
    description: 'Soft crochet gajra strands in ivory and crimson, a wearable everlasting bloom.',
  },
  {
    id: 'brown-macrame-bag',
    name: 'Brown Macrame Bag',
    category: 'bags',
    image: '/Brown Mecrame bag.png',
    description: 'A woven crossbody bag with a tasseled drop and braided strap, finished in warm brown.',
  },
  {
    id: 'navy-macrame-bag',
    name: 'Navy Quilted Bag',
    category: 'bags',
    image: '/Mecrsme Bag.png',
    description: 'A structured quilted crossbody in deep navy with a gold chain strap.',
  },
  {
    id: 'red-rose-bag',
    name: 'Red Rose Bag',
    category: 'bags',
    image: '/RED ROSE BAG.png',
    description: 'A statement bag shaped like a blooming crochet rose, with a gold ring handle and chain strap.',
  },
  {
    id: 'khizra-quran-cover',
    name: 'Khizra Floral Quran Cover',
    category: 'quran-covers',
    image: '/Khizra Quran Cover.png',
    description: 'A soft crochet Quran cover with delicate floral detailing, handmade for everyday use.',
  },
  {
    id: 'kaba-quran-cover',
    name: 'Divine Protection Quran Cover',
    category: 'quran-covers',
    image: '/Quran Cover Kaba.png',
    description: 'A black and gold crochet Quran cover inspired by the Kaaba, with a crescent moon detail.',
  },
]

export function filterProductsByCategory(list, category) {
  if (category === 'all') return list
  return list.filter((p) => p.category === category)
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm run test`
Expected: PASS (3 tests)

- [ ] **Step 6: Commit**

```bash
git add src/data/
git commit -m "feat: add product data and category filter with tests"
```

---

## Task 3: Global design tokens (`src/index.css`)

**Files:** Create/replace `src/index.css`

- [ ] **Step 1: Write the design tokens and base styles**

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Poppins:wght@300;400;500;600&display=swap');

:root {
  --color-bg: #FBF6EE;
  --color-bg-alt: #F3E9D8;
  --color-brown: #6B4F3B;
  --color-brown-dark: #4A362A;
  --color-rose: #C97B84;
  --color-gold: #B8935A;
  --color-text: #3A2C22;
  --color-whatsapp: #25D366;

  --font-display: 'Playfair Display', serif;
  --font-body: 'Poppins', sans-serif;

  --radius-lg: 18px;
  --radius-md: 12px;
  --shadow-soft: 0 10px 30px rgba(107, 79, 59, 0.12);
}

* { box-sizing: border-box; }

html, body, #root {
  margin: 0;
  padding: 0;
  min-height: 100%;
}

body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  line-height: 1.6;
}

h1, h2, h3, h4 {
  font-family: var(--font-display);
  color: var(--color-brown-dark);
  margin: 0 0 0.5em;
}

a { color: inherit; text-decoration: none; }

img { max-width: 100%; display: block; }

.container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  border-radius: 999px;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.95rem;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn:hover { transform: translateY(-2px); }

.btn-primary {
  background: var(--color-rose);
  color: #fff;
  box-shadow: var(--shadow-soft);
}

.btn-whatsapp {
  background: var(--color-whatsapp);
  color: #fff;
  box-shadow: 0 8px 20px rgba(37, 211, 102, 0.3);
}

.btn-outline {
  background: transparent;
  color: var(--color-brown);
  border: 1.5px solid var(--color-brown);
}

.section {
  padding: 72px 0;
}

.section-title {
  text-align: center;
  font-size: 2.2rem;
  margin-bottom: 12px;
}

.section-subtitle {
  text-align: center;
  color: var(--color-brown);
  max-width: 560px;
  margin: 0 auto 48px;
  font-weight: 300;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/index.css
git commit -m "feat: add warm-boho design tokens and base styles"
```

---

## Task 4: WhatsAppButton, Header, Footer components

**Files:**
- Create: `src/components/WhatsAppButton.jsx`
- Create: `src/components/Header.jsx`, `src/components/Header.css`
- Create: `src/components/Footer.jsx`, `src/components/Footer.css`

- [ ] **Step 1: `src/components/WhatsAppButton.jsx`**

```jsx
import { WHATSAPP_URL } from '../data/constants'

export default function WhatsAppButton({ label = 'Order via WhatsApp', className = 'btn btn-whatsapp' }) {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
    </a>
  )
}
```

- [ ] **Step 2: `src/components/Header.jsx`**

```jsx
import { NavLink } from 'react-router-dom'
import { INSTAGRAM_URL } from '../data/constants'
import WhatsAppButton from './WhatsAppButton'
import './Header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <NavLink to="/" className="site-logo">
          <img src="/logo Misa.jpeg" alt="MisaBloom Studio" />
        </NavLink>
        <nav className="site-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="site-header-actions">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="insta-icon">
            IG
          </a>
          <WhatsAppButton label="WhatsApp Us" className="btn btn-whatsapp btn-sm" />
        </div>
      </div>
    </header>
  )
}
```

- [ ] **Step 3: `src/components/Header.css`**

```css
.site-header {
  position: sticky;
  top: 0;
  background: rgba(251, 246, 238, 0.92);
  backdrop-filter: blur(8px);
  z-index: 100;
  border-bottom: 1px solid rgba(107, 79, 59, 0.1);
}

.site-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  padding-bottom: 12px;
  gap: 24px;
}

.site-logo img {
  height: 56px;
  width: 56px;
  object-fit: cover;
  border-radius: 50%;
}

.site-nav {
  display: flex;
  gap: 28px;
  font-weight: 500;
}

.site-nav a {
  color: var(--color-brown);
  padding-bottom: 4px;
  border-bottom: 2px solid transparent;
}

.site-nav a.active {
  border-bottom-color: var(--color-rose);
}

.site-header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.insta-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1.5px solid var(--color-brown);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--color-brown);
}

.btn-sm { padding: 8px 18px; font-size: 0.85rem; }

@media (max-width: 720px) {
  .site-nav { display: none; }
}
```

- [ ] **Step 4: `src/components/Footer.jsx`**

```jsx
import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <img src="/logo Misa.jpeg" alt="MisaBloom Studio" className="footer-logo" />
        <p className="footer-tagline">Blooming beauty, one stitch at a time.</p>
        <div className="footer-links">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @misa.bloomstudio</a>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} MisaBloom Studio. Handmade with love.</p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 5: `src/components/Footer.css`**

```css
.site-footer {
  background: var(--color-brown-dark);
  color: var(--color-bg);
  padding: 56px 0 32px;
  text-align: center;
}

.footer-logo {
  height: 64px;
  width: 64px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 16px;
}

.footer-tagline {
  font-family: var(--font-display);
  font-size: 1.2rem;
  margin-bottom: 20px;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 32px;
  margin-bottom: 24px;
  font-weight: 500;
}

.footer-links a:hover { color: var(--color-rose); }

.footer-copy {
  font-size: 0.8rem;
  opacity: 0.7;
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/WhatsAppButton.jsx src/components/Header.jsx src/components/Header.css src/components/Footer.jsx src/components/Footer.css
git commit -m "feat: add header, footer, and whatsapp button components"
```

---

## Task 5: ProductCard component

**Files:** Create `src/components/ProductCard.jsx`, `src/components/ProductCard.css`

- [ ] **Step 1: `src/components/ProductCard.jsx`**

```jsx
import WhatsAppButton from './WhatsAppButton'
import './ProductCard.css'

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-card-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <WhatsAppButton label="Order via WhatsApp" className="btn btn-whatsapp btn-sm" />
      </div>
    </div>
  )
}
```

- [ ] **Step 2: `src/components/ProductCard.css`**

```css
.product-card {
  background: #fff;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(107, 79, 59, 0.18);
}

.product-card-image {
  aspect-ratio: 1 / 1;
  overflow: hidden;
}

.product-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-card-body {
  padding: 20px;
}

.product-card-body h3 {
  font-size: 1.15rem;
  margin-bottom: 8px;
}

.product-card-body p {
  font-size: 0.9rem;
  color: var(--color-brown);
  margin-bottom: 16px;
  min-height: 3.2em;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ProductCard.jsx src/components/ProductCard.css
git commit -m "feat: add product card component"
```

---

## Task 6: Home page

**Files:** Create `src/pages/Home.jsx`, `src/pages/Home.css`

- [ ] **Step 1: `src/pages/Home.jsx`**

```jsx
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
```

- [ ] **Step 2: `src/pages/Home.css`**

```css
.hero {
  position: relative;
  height: 78vh;
  min-height: 480px;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(58, 44, 34, 0.35), rgba(58, 44, 34, 0.75));
}

.hero-content {
  position: relative;
  color: #fff;
  max-width: 640px;
}

.hero-content h1 {
  color: #fff;
  font-size: 3rem;
  margin-bottom: 16px;
}

.hero-content p {
  font-size: 1.1rem;
  margin-bottom: 28px;
  font-weight: 300;
}

.hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }

.section-alt { background: var(--color-bg-alt); }

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.category-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 1 / 1;
  box-shadow: var(--shadow-soft);
}

.category-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.category-card:hover img { transform: scale(1.08); }

.category-card span {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 14px;
  background: linear-gradient(180deg, transparent, rgba(58,44,34,0.8));
  color: #fff;
  font-family: var(--font-display);
  font-size: 1.1rem;
  text-align: center;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.insta-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}

.insta-grid img {
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: var(--radius-md);
}

.insta-teaser-cta { text-align: center; }

@media (max-width: 900px) {
  .category-grid, .product-grid { grid-template-columns: repeat(2, 1fr); }
  .insta-grid { grid-template-columns: repeat(3, 1fr); }
  .hero-content h1 { font-size: 2.2rem; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/Home.jsx src/pages/Home.css
git commit -m "feat: add home page"
```

---

## Task 7: Shop page (with category filter UI)

**Files:** Create `src/pages/Shop.jsx`, `src/pages/Shop.css`

- [ ] **Step 1: `src/pages/Shop.jsx`**

```jsx
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, filterProductsByCategory } from '../data/products'
import ProductCard from '../components/ProductCard'
import './Shop.css'

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'bouquets', label: 'Bouquets' },
  { key: 'bags', label: 'Bags' },
  { key: 'quran-covers', label: 'Quran Covers' },
  { key: 'gajra', label: 'Gajra' },
]

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [active, setActive] = useState(searchParams.get('category') || 'all')

  useEffect(() => {
    const fromUrl = searchParams.get('category')
    if (fromUrl) setActive(fromUrl)
  }, [searchParams])

  const visible = filterProductsByCategory(products, active)

  return (
    <div className="shop-page container section">
      <h1 className="section-title">Our Handmade Collection</h1>
      <p className="section-subtitle">Every piece is made to order — message us on WhatsApp to discuss color, size and price.</p>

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
        {visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: `src/pages/Shop.css`**

```css
.shop-tabs {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.shop-tab {
  padding: 10px 22px;
  border-radius: 999px;
  border: 1.5px solid var(--color-brown);
  background: transparent;
  color: var(--color-brown);
  font-family: var(--font-body);
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.shop-tab.active,
.shop-tab:hover {
  background: var(--color-brown);
  color: #fff;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/Shop.jsx src/pages/Shop.css
git commit -m "feat: add shop page with category filter tabs"
```

---

## Task 8: About page

**Files:** Create `src/pages/About.jsx`, `src/pages/About.css`

- [ ] **Step 1: `src/pages/About.jsx`**

```jsx
import WhatsAppButton from '../components/WhatsAppButton'
import './About.css'

export default function About() {
  return (
    <div className="about-page">
      <section className="section container about-hero">
        <h1>Handmade with love, stitch by stitch.</h1>
        <p>
          MisaBloom Studio is a home-based crochet studio creating one-of-a-kind bouquets, bags,
          gajra and Quran covers. Every piece starts as a single strand of yarn and is shaped by
          hand into something meant to be kept, gifted, and loved for years — no two pieces are
          ever quite the same.
        </p>
      </section>

      <section className="section section-alt about-gallery">
        <div className="container about-gallery-grid">
          <img src="/Gajray.png" alt="MisaBloom crochet workspace" />
          <img src="/Khizra Quran Cover.png" alt="Handmade Quran cover" />
        </div>
      </section>

      <section className="section container about-cta">
        <h2 className="section-title">Have something in mind?</h2>
        <p className="section-subtitle">We love custom orders — colors, sizes, and designs made just for you.</p>
        <WhatsAppButton label="Start a Conversation" />
      </section>
    </div>
  )
}
```

- [ ] **Step 2: `src/pages/About.css`**

```css
.about-hero {
  text-align: center;
  max-width: 720px;
}

.about-hero p {
  font-size: 1.05rem;
  color: var(--color-brown);
}

.about-gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.about-gallery-grid img {
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.about-cta {
  text-align: center;
}

@media (max-width: 700px) {
  .about-gallery-grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/About.jsx src/pages/About.css
git commit -m "feat: add about page"
```

---

## Task 9: Contact page

**Files:** Create `src/pages/Contact.jsx`, `src/pages/Contact.css`

- [ ] **Step 1: `src/pages/Contact.jsx`**

```jsx
import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import './Contact.css'

const steps = [
  { title: 'Message Us', text: 'Reach out on WhatsApp or Instagram with what you have in mind.' },
  { title: 'Confirm the Details', text: 'We\'ll discuss design, colors, size and price together.' },
  { title: 'Handmade & Delivered', text: 'Your piece is crocheted by hand and delivered to your door.' },
]

export default function Contact() {
  return (
    <div className="contact-page container section">
      <h1 className="section-title">Let's Create Something Beautiful</h1>
      <p className="section-subtitle">Reach out — we typically reply within a few hours.</p>

      <div className="contact-cards">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-card whatsapp">
          <h3>WhatsApp</h3>
          <p>Fastest way to order or ask a question.</p>
          <span className="btn btn-whatsapp">Chat Now</span>
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-card instagram">
          <h3>Instagram</h3>
          <p>See our latest work @misa.bloomstudio</p>
          <span className="btn btn-outline">Follow Us</span>
        </a>
      </div>

      <div className="contact-steps">
        {steps.map((step, i) => (
          <div key={step.title} className="contact-step">
            <span className="contact-step-number">{i + 1}</span>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: `src/pages/Contact.css`**

```css
.contact-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 64px;
}

.contact-card {
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  padding: 36px;
  text-align: center;
  transition: transform 0.25s ease;
}

.contact-card:hover { transform: translateY(-6px); }

.contact-card p { color: var(--color-brown); margin-bottom: 20px; }

.contact-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  text-align: center;
}

.contact-step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-rose);
  color: #fff;
  font-family: var(--font-display);
  margin-bottom: 12px;
}

@media (max-width: 700px) {
  .contact-cards, .contact-steps { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/Contact.jsx src/pages/Contact.css
git commit -m "feat: add contact page"
```

---

## Task 10: Wire up routing in App.jsx and main.jsx

**Files:** Modify `src/App.jsx`, `src/main.jsx`

- [ ] **Step 1: `src/main.jsx`**

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```

- [ ] **Step 2: `src/App.jsx`**

```jsx
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 3: Run the full test suite**

Run: `npm run test`
Expected: PASS (all product filter tests)

- [ ] **Step 4: Start the dev server and visually verify all 4 routes**

Run: `npm run dev`, open the printed local URL, click through Home / Shop / About / Contact, confirm images load, WhatsApp/Instagram links open correctly, and the Shop category tabs filter correctly.

- [ ] **Step 5: Commit**

```bash
git add src/App.jsx src/main.jsx
git commit -m "feat: wire up routing across all pages"
```

---

## Task 11: Production build check

**Files:** none (verification only)

- [ ] **Step 1: Run a production build**

Run: `npm run build`
Expected: builds successfully with no errors, outputs to `dist/`

- [ ] **Step 2: Preview the production build**

Run: `npm run preview`, open the printed URL, spot-check Home and Shop pages render correctly.

- [ ] **Step 3: Add `dist/` and `node_modules/` to `.gitignore` if not already present, commit any remaining changes**

```bash
git status
git add -A
git commit -m "chore: final polish pass" --allow-empty
```
