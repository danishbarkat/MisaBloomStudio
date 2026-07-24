# Admin Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local-only (IndexedDB-backed) admin dashboard at `/admin/*` that lets the MisaBloom owner log in, manage the product catalog (add/edit/delete, with image and video upload), and edit the site's Home/About/Contact/Footer text — with changes reflected immediately on the public pages in the same browser.

**Architecture:** `idb-keyval` stores two records in IndexedDB: a `products` array (seeded from the existing static list on first run) and a `site-content` object (defaulting to today's copy). New hooks (`useProducts`, `useSiteContent`, `useObjectUrl`, `useAdminAuth`) wrap this storage for both the public pages (Home/Shop/About/Contact, which switch from static imports to these hooks) and the new `/admin/*` pages. A `RequireAdminAuth` route guard protects everything under `/admin` except `/admin/login`, backed by a pure `verifyCredentials()` function (session-only, client-side check — not real security, as agreed in the design spec).

**Tech Stack:** React Router (already installed), `idb-keyval` (new), Vitest for the two pure-logic units (`verifyCredentials`, `formatCategoryLabel`) — everything else is verified manually via dev server + screenshots, consistent with how the rest of this project has been verified.

---

## File Structure

```
src/
  lib/
    db.js                      # idb-keyval wrapper: load/save products + site content, seeding, defaults
    auth.js                    # verifyCredentials() pure function + session storage key constant
  hooks/
    useObjectUrl.js            # Blob -> object URL, with cleanup on unmount/change
    useProducts.js             # { products, loading, addProduct, updateProduct, deleteProduct }
    useSiteContent.js          # { content, updateContent }
    useAdminAuth.js            # { isAuthenticated, login, logout }
  components/
    RequireAdminAuth.jsx       # route guard, redirects to /admin/login if not authenticated
    AdminLayout.jsx / .css     # shared admin topbar/nav wrapper used by every /admin/* page except login
  pages/
    admin/
      AdminLogin.jsx
      AdminDashboard.jsx
      AdminProductList.jsx
      AdminProductForm.jsx     # shared for /admin/products/new and /admin/products/:id
      AdminContentEditor.jsx
      Admin.css                # shared admin page styling (forms, grids, buttons)
    Home.jsx                   # modified: useProducts + useSiteContent instead of static import
    Shop.jsx                   # modified: useProducts + dynamic category tabs
    About.jsx                  # modified: useSiteContent for title/body
    Contact.jsx                # modified: useSiteContent for title/subtitle
  components/
    ProductCard.jsx            # modified: renders imageBlob via useObjectUrl when present
    Footer.jsx                 # modified: useSiteContent for tagline + small "Admin" link
  data/
    products.js                # modified: add formatCategoryLabel() + test
  App.jsx                      # modified: add /admin/* routes, hide public Header/Footer/FloatingWhatsApp on admin routes
```

---

## Task 1: Install idb-keyval and build the data layer

**Files:**
- Modify: `package.json` (add `idb-keyval` dependency)
- Create: `src/lib/db.js`

- [ ] **Step 1: Install idb-keyval**

Run: `npm install idb-keyval`

- [ ] **Step 2: Write `src/lib/db.js`**

```js
import { get, set } from 'idb-keyval'
import { products as seedProducts } from '../data/products'

const PRODUCTS_KEY = 'misabloom-products'
const CONTENT_KEY = 'misabloom-site-content'

export const defaultSiteContent = {
  heroTitle: 'Blooming beauty, one stitch at a time.',
  heroSubtitle:
    'Handmade crochet bouquets, bags, gajra and Quran covers — made with love in every stitch.',
  aboutTitle: 'Handmade with love, stitch by stitch.',
  aboutBody:
    'MisaBloom Studio is a home-based crochet studio creating one-of-a-kind bouquets, bags, gajra and Quran covers. Every piece starts as a single strand of yarn and is shaped by hand into something meant to be kept, gifted, and loved for years — no two pieces are ever quite the same.',
  contactTitle: "Let's Create Something Beautiful",
  contactSubtitle: 'Reach out — we typically reply within a few hours.',
  footerTagline: 'Blooming beauty, one stitch at a time.',
}

export async function loadProducts() {
  const stored = await get(PRODUCTS_KEY)
  if (stored && stored.length) return stored
  await set(PRODUCTS_KEY, seedProducts)
  return seedProducts
}

export async function saveProducts(list) {
  await set(PRODUCTS_KEY, list)
}

export async function loadSiteContent() {
  const stored = await get(CONTENT_KEY)
  return { ...defaultSiteContent, ...(stored || {}) }
}

export async function saveSiteContent(content) {
  await set(CONTENT_KEY, content)
}
```

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json src/lib/db.js
git commit -m "feat: add idb-keyval data layer for products and site content"
```

---

## Task 2: Auth logic

**Files:**
- Create: `src/lib/auth.js`
- Test: `src/lib/auth.test.js`
- Create: `src/hooks/useAdminAuth.js`

- [ ] **Step 1: Write the failing test**

```js
// src/lib/auth.test.js
import { describe, it, expect } from 'vitest'
import { verifyCredentials } from './auth'

describe('verifyCredentials', () => {
  it('returns true for the correct username and password', () => {
    expect(verifyCredentials('misa.bloomstudio', 'Bl00m@shariq')).toBe(true)
  })

  it('returns false for a wrong password', () => {
    expect(verifyCredentials('misa.bloomstudio', 'wrongpass')).toBe(false)
  })

  it('returns false for a wrong username', () => {
    expect(verifyCredentials('someone-else', 'Bl00m@shariq')).toBe(false)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test`
Expected: FAIL — `./auth` does not exist yet.

- [ ] **Step 3: Write `src/lib/auth.js`**

```js
const ADMIN_USERNAME = 'misa.bloomstudio'
const ADMIN_PASSWORD = 'Bl00m@shariq'

export const AUTH_SESSION_KEY = 'misabloom-admin-auth'

export function verifyCredentials(username, password) {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test`
Expected: PASS (3 tests)

- [ ] **Step 5: Write `src/hooks/useAdminAuth.js`**

```js
import { useState, useCallback } from 'react'
import { verifyCredentials, AUTH_SESSION_KEY } from '../lib/auth'

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem(AUTH_SESSION_KEY) === 'true'
  )

  const login = useCallback((username, password) => {
    if (verifyCredentials(username, password)) {
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true')
      setIsAuthenticated(true)
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(AUTH_SESSION_KEY)
    setIsAuthenticated(false)
  }, [])

  return { isAuthenticated, login, logout }
}
```

- [ ] **Step 6: Commit**

```bash
git add src/lib/auth.js src/lib/auth.test.js src/hooks/useAdminAuth.js
git commit -m "feat: add admin auth check (client-side soft gate) with tests"
```

---

## Task 3: useObjectUrl hook

**Files:** Create `src/hooks/useObjectUrl.js`

- [ ] **Step 1: Write the hook**

```js
import { useEffect, useState } from 'react'

export function useObjectUrl(blob) {
  const [url, setUrl] = useState(null)

  useEffect(() => {
    if (!blob) {
      setUrl(null)
      return
    }
    const objectUrl = URL.createObjectURL(blob)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [blob])

  return url
}
```

- [ ] **Step 2: Commit**

```bash
git add src/hooks/useObjectUrl.js
git commit -m "feat: add useObjectUrl hook for blob preview URLs"
```

---

## Task 4: useProducts and useSiteContent hooks

**Files:**
- Create: `src/hooks/useProducts.js`
- Create: `src/hooks/useSiteContent.js`

- [ ] **Step 1: Write `src/hooks/useProducts.js`**

```js
import { useState, useEffect, useCallback } from 'react'
import { loadProducts, saveProducts } from '../lib/db'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    loadProducts().then((list) => {
      if (active) {
        setProducts(list)
        setLoading(false)
      }
    })
    return () => {
      active = false
    }
  }, [])

  const addProduct = useCallback(
    async (product) => {
      const withId = {
        ...product,
        id: product.id || crypto.randomUUID(),
        createdAt: Date.now(),
      }
      const next = [...products, withId]
      setProducts(next)
      await saveProducts(next)
      return withId
    },
    [products]
  )

  const updateProduct = useCallback(
    async (id, updates) => {
      const next = products.map((p) => (p.id === id ? { ...p, ...updates } : p))
      setProducts(next)
      await saveProducts(next)
    },
    [products]
  )

  const deleteProduct = useCallback(
    async (id) => {
      const next = products.filter((p) => p.id !== id)
      setProducts(next)
      await saveProducts(next)
    },
    [products]
  )

  return { products, loading, addProduct, updateProduct, deleteProduct }
}
```

- [ ] **Step 2: Write `src/hooks/useSiteContent.js`**

```js
import { useState, useEffect, useCallback } from 'react'
import { loadSiteContent, saveSiteContent, defaultSiteContent } from '../lib/db'

export function useSiteContent() {
  const [content, setContent] = useState(defaultSiteContent)

  useEffect(() => {
    let active = true
    loadSiteContent().then((c) => {
      if (active) setContent(c)
    })
    return () => {
      active = false
    }
  }, [])

  const updateContent = useCallback(
    async (updates) => {
      const next = { ...content, ...updates }
      setContent(next)
      await saveSiteContent(next)
    },
    [content]
  )

  return { content, updateContent }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useProducts.js src/hooks/useSiteContent.js
git commit -m "feat: add useProducts and useSiteContent hooks"
```

---

## Task 5: formatCategoryLabel + product data updates

**Files:**
- Modify: `src/data/products.js`
- Test: `src/data/products.test.js`

- [ ] **Step 1: Add a failing test case**

Append to `src/data/products.test.js`:

```js
import { formatCategoryLabel } from './products'

describe('formatCategoryLabel', () => {
  it('title-cases a kebab-case category key', () => {
    expect(formatCategoryLabel('quran-covers')).toBe('Quran Covers')
  })

  it('capitalizes a single-word category key', () => {
    expect(formatCategoryLabel('bags')).toBe('Bags')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test`
Expected: FAIL — `formatCategoryLabel` is not exported yet.

- [ ] **Step 3: Add the function to `src/data/products.js`**

Append after `categoryLabels`:

```js
export function formatCategoryLabel(key) {
  return key
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run test`
Expected: PASS (8 tests total: 3 filter + 3 auth + 2 label)

- [ ] **Step 5: Commit**

```bash
git add src/data/products.js src/data/products.test.js
git commit -m "feat: add formatCategoryLabel for dynamic category display"
```

---

## Task 6: RequireAdminAuth + AdminLayout

**Files:**
- Create: `src/components/RequireAdminAuth.jsx`
- Create: `src/components/AdminLayout.jsx`
- Create: `src/components/AdminLayout.css`

- [ ] **Step 1: `src/components/RequireAdminAuth.jsx`**

```jsx
import { Navigate } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'

export default function RequireAdminAuth({ children }) {
  const { isAuthenticated } = useAdminAuth()
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />
  return children
}
```

- [ ] **Step 2: `src/components/AdminLayout.jsx`**

```jsx
import { Link, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'
import './AdminLayout.css'

export default function AdminLayout({ title, children }) {
  const { logout } = useAdminAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="admin-page">
      <header className="admin-topbar">
        <Link to="/admin" className="admin-brand">MisaBloom Admin</Link>
        <nav className="admin-nav">
          <Link to="/admin/products">Products</Link>
          <Link to="/admin/content">Site Content</Link>
          <Link to="/" target="_blank" rel="noopener noreferrer">View Site ↗</Link>
        </nav>
        <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
      </header>
      <main className="admin-main container">
        {title && <h1 className="admin-page-title">{title}</h1>}
        {children}
      </main>
    </div>
  )
}
```

- [ ] **Step 3: `src/components/AdminLayout.css`**

```css
.admin-page {
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.admin-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 16px 32px;
  background: var(--color-brown-dark);
  color: #fff;
  flex-wrap: wrap;
}

.admin-brand {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: #fff;
}

.admin-nav {
  display: flex;
  gap: 24px;
  font-weight: 500;
}

.admin-nav a {
  color: rgba(255, 255, 255, 0.85);
}

.admin-nav a:hover {
  color: var(--color-gold);
}

.admin-main {
  padding: 40px 24px 80px;
  max-width: 1000px;
}

.admin-page-title {
  font-size: 1.8rem;
  margin-bottom: 28px;
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/RequireAdminAuth.jsx src/components/AdminLayout.jsx src/components/AdminLayout.css
git commit -m "feat: add admin route guard and shared admin layout"
```

---

## Task 7: AdminLogin page

**Files:**
- Create: `src/pages/admin/AdminLogin.jsx`
- Create: `src/pages/admin/Admin.css`

- [ ] **Step 1: `src/pages/admin/AdminLogin.jsx`**

```jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../../hooks/useAdminAuth'
import './Admin.css'

export default function AdminLogin() {
  const { login } = useAdminAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (login(username, password)) {
      navigate('/admin')
    } else {
      setError('Incorrect username or password.')
    }
  }

  return (
    <div className="admin-auth-page">
      <form className="admin-auth-card" onSubmit={handleSubmit}>
        <img src="/logo Misa.jpeg" alt="MisaBloom Studio" className="admin-auth-logo" />
        <h1>Admin Login</h1>
        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p className="admin-error">{error}</p>}
        <button type="submit" className="btn btn-primary">Log In</button>
      </form>
    </div>
  )
}
```

- [ ] **Step 2: `src/pages/admin/Admin.css`**

```css
.admin-auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-alt);
  padding: 24px;
}

.admin-auth-card {
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lift);
  padding: 40px;
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: center;
}

.admin-auth-logo {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto;
}

.admin-auth-card label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-brown);
}

.admin-auth-card input,
.admin-form input,
.admin-form select,
.admin-form textarea {
  font-family: var(--font-body);
  font-size: 0.95rem;
  padding: 10px 14px;
  border: 1.5px solid rgba(107, 79, 59, 0.25);
  border-radius: var(--radius-md);
  background: var(--color-bg);
  color: var(--color-text);
}

.admin-auth-card input:focus,
.admin-form input:focus,
.admin-form select:focus,
.admin-form textarea:focus {
  outline: none;
  border-color: var(--color-rose);
}

.admin-error {
  color: #b3261e;
  font-size: 0.85rem;
  margin: 0;
}

.admin-toolbar {
  margin-bottom: 24px;
}

.admin-dashboard-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.admin-dashboard-card {
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  padding: 32px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.admin-dashboard-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lift);
}

.admin-product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.admin-product-card {
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
}

.admin-product-thumb {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

.admin-product-info {
  padding: 14px 16px 0;
}

.admin-product-category {
  font-size: 0.78rem;
  color: var(--color-brown);
  text-transform: capitalize;
}

.admin-product-actions {
  display: flex;
  gap: 10px;
  padding: 14px 16px;
}

.admin-btn-delete {
  background: #fdeceb;
  color: #b3261e;
}

.admin-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: #fff;
  padding: 32px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  max-width: 560px;
}

.admin-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 500;
  color: var(--color-brown);
  font-size: 0.9rem;
}

.admin-form-section {
  font-size: 1.1rem;
  margin-top: 12px;
  border-top: 1px solid rgba(107, 79, 59, 0.12);
  padding-top: 16px;
}

.admin-form-section:first-child {
  margin-top: 0;
  border-top: none;
  padding-top: 0;
}

.admin-image-preview {
  width: 160px;
  height: 160px;
  object-fit: cover;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-soft);
}

.admin-video-preview {
  width: 100%;
  max-width: 320px;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-soft);
}

.admin-form-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 8px;
}

.admin-saved-msg {
  color: var(--color-whatsapp-dark);
  font-weight: 500;
}

@media (max-width: 600px) {
  .admin-dashboard-cards {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/admin/AdminLogin.jsx src/pages/admin/Admin.css
git commit -m "feat: add admin login page"
```

---

## Task 8: AdminDashboard page

**Files:** Create `src/pages/admin/AdminDashboard.jsx`

- [ ] **Step 1: Write the page**

```jsx
import { Link } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import './Admin.css'

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="admin-dashboard-cards">
        <Link to="/admin/products" className="admin-dashboard-card">
          <h2>Manage Products</h2>
          <p>Add, edit, or remove products — including photos and videos.</p>
        </Link>
        <Link to="/admin/content" className="admin-dashboard-card">
          <h2>Edit Site Content</h2>
          <p>Update the Home, About, Contact, and Footer text.</p>
        </Link>
      </div>
    </AdminLayout>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/admin/AdminDashboard.jsx
git commit -m "feat: add admin dashboard home page"
```

---

## Task 9: AdminProductList page

**Files:** Create `src/pages/admin/AdminProductList.jsx`

- [ ] **Step 1: Write the page**

```jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { useProducts } from '../../hooks/useProducts'
import { useObjectUrl } from '../../hooks/useObjectUrl'
import './Admin.css'

function AdminProductThumb({ product }) {
  const blobUrl = useObjectUrl(product.imageBlob)
  const src = product.imageBlob ? blobUrl : product.image
  return <img src={src} alt={product.name} className="admin-product-thumb" />
}

export default function AdminProductList() {
  const { products, loading, deleteProduct } = useProducts()
  const [confirmId, setConfirmId] = useState(null)

  function handleDeleteClick(id) {
    if (confirmId === id) {
      deleteProduct(id)
      setConfirmId(null)
    } else {
      setConfirmId(id)
    }
  }

  return (
    <AdminLayout title="Products">
      <div className="admin-toolbar">
        <Link to="/admin/products/new" className="btn btn-primary">+ Add Product</Link>
      </div>
      {loading ? (
        <p>Loading…</p>
      ) : (
        <div className="admin-product-grid">
          {products.map((product) => (
            <div key={product.id} className="admin-product-card">
              <AdminProductThumb product={product} />
              <div className="admin-product-info">
                <h3>{product.name}</h3>
                <span className="admin-product-category">{product.category}</span>
              </div>
              <div className="admin-product-actions">
                <Link to={`/admin/products/${product.id}`} className="btn btn-outline btn-sm">Edit</Link>
                <button className="btn btn-sm admin-btn-delete" onClick={() => handleDeleteClick(product.id)}>
                  {confirmId === product.id ? 'Confirm delete?' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/admin/AdminProductList.jsx
git commit -m "feat: add admin product list page with delete confirm"
```

---

## Task 10: AdminProductForm page (add/edit, image + video upload)

**Files:** Create `src/pages/admin/AdminProductForm.jsx`

- [ ] **Step 1: Write the page**

```jsx
import { useState, useEffect, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { useProducts } from '../../hooks/useProducts'
import { useObjectUrl } from '../../hooks/useObjectUrl'
import './Admin.css'

const MAX_VIDEO_BYTES = 50 * 1024 * 1024

export default function AdminProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, loading, addProduct, updateProduct } = useProducts()
  const isEdit = Boolean(id)
  const existing = isEdit ? products.find((p) => p.id === id) : null

  const availableCategories = useMemo(() => {
    const set = new Set(products.map((p) => p.category))
    if (set.size === 0) return ['bouquets', 'bags', 'quran-covers', 'gajra']
    return Array.from(set)
  }, [products])

  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [isNewCategory, setIsNewCategory] = useState(false)
  const [customCategory, setCustomCategory] = useState('')
  const [description, setDescription] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [videoError, setVideoError] = useState('')
  const [initialized, setInitialized] = useState(!isEdit)

  useEffect(() => {
    if (!isEdit && !category && availableCategories.length) {
      setCategory(availableCategories[0])
    }
  }, [isEdit, category, availableCategories])

  useEffect(() => {
    if (isEdit && existing && !initialized) {
      setName(existing.name)
      setDescription(existing.description)
      if (availableCategories.includes(existing.category)) {
        setCategory(existing.category)
      } else {
        setIsNewCategory(true)
        setCustomCategory(existing.category)
      }
      setInitialized(true)
    }
  }, [isEdit, existing, initialized, availableCategories])

  const newImagePreview = useObjectUrl(imageFile)
  const existingImagePreview = useObjectUrl(existing?.imageBlob)
  const newVideoPreview = useObjectUrl(videoFile)
  const existingVideoPreview = useObjectUrl(existing?.videoBlob)

  const imagePreviewSrc =
    newImagePreview || existingImagePreview || (existing && existing.image) || null
  const videoPreviewSrc = newVideoPreview || existingVideoPreview || null

  function handleVideoChange(e) {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > MAX_VIDEO_BYTES) {
      setVideoError('Video is too large — please keep it under 50MB.')
      setVideoFile(null)
      return
    }
    setVideoError('')
    setVideoFile(file)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const finalCategory = isNewCategory ? customCategory.trim() : category
    const payload = { name, category: finalCategory, description }
    if (imageFile) payload.imageBlob = imageFile
    if (videoFile) payload.videoBlob = videoFile

    if (isEdit) {
      await updateProduct(id, payload)
    } else {
      if (!imageFile) {
        window.alert('Please upload a product photo.')
        return
      }
      await addProduct(payload)
    }
    navigate('/admin/products')
  }

  if (isEdit && loading) {
    return (
      <AdminLayout title="Edit Product">
        <p>Loading…</p>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title={isEdit ? 'Edit Product' : 'Add Product'}>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>

        <label>
          Category
          <select
            value={isNewCategory ? '__new__' : category}
            onChange={(e) => {
              if (e.target.value === '__new__') {
                setIsNewCategory(true)
              } else {
                setIsNewCategory(false)
                setCategory(e.target.value)
              }
            }}
          >
            {availableCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
            <option value="__new__">+ Add new category</option>
          </select>
        </label>
        {isNewCategory && (
          <label>
            New category name
            <input
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              placeholder="e.g. wall-hangings"
              required
            />
          </label>
        )}

        <label>
          Description
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>

        <label>
          Product Photo
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0] || null)} />
        </label>
        {imagePreviewSrc && <img src={imagePreviewSrc} alt="Preview" className="admin-image-preview" />}

        <label>
          Product Video (optional, max 50MB)
          <input type="file" accept="video/*" onChange={handleVideoChange} />
        </label>
        {videoError && <p className="admin-error">{videoError}</p>}
        {videoPreviewSrc && <video src={videoPreviewSrc} controls className="admin-video-preview" />}

        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">Save</button>
          <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/products')}>
            Cancel
          </button>
        </div>
      </form>
    </AdminLayout>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/admin/AdminProductForm.jsx
git commit -m "feat: add admin product add/edit form with image and video upload"
```

---

## Task 11: AdminContentEditor page

**Files:** Create `src/pages/admin/AdminContentEditor.jsx`

- [ ] **Step 1: Write the page**

```jsx
import { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { useSiteContent } from '../../hooks/useSiteContent'
import './Admin.css'

export default function AdminContentEditor() {
  const { content, updateContent } = useSiteContent()
  const [form, setForm] = useState(content)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setForm(content)
  }, [content])

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    setSaved(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    await updateContent(form)
    setSaved(true)
  }

  return (
    <AdminLayout title="Site Content">
      <form className="admin-form" onSubmit={handleSubmit}>
        <h2 className="admin-form-section">Home</h2>
        <label>
          Hero Title
          <input value={form.heroTitle} onChange={(e) => handleChange('heroTitle', e.target.value)} />
        </label>
        <label>
          Hero Subtitle
          <textarea
            rows={2}
            value={form.heroSubtitle}
            onChange={(e) => handleChange('heroSubtitle', e.target.value)}
          />
        </label>

        <h2 className="admin-form-section">About</h2>
        <label>
          About Title
          <input value={form.aboutTitle} onChange={(e) => handleChange('aboutTitle', e.target.value)} />
        </label>
        <label>
          About Story
          <textarea
            rows={4}
            value={form.aboutBody}
            onChange={(e) => handleChange('aboutBody', e.target.value)}
          />
        </label>

        <h2 className="admin-form-section">Contact</h2>
        <label>
          Contact Title
          <input value={form.contactTitle} onChange={(e) => handleChange('contactTitle', e.target.value)} />
        </label>
        <label>
          Contact Subtitle
          <textarea
            rows={2}
            value={form.contactSubtitle}
            onChange={(e) => handleChange('contactSubtitle', e.target.value)}
          />
        </label>

        <h2 className="admin-form-section">Footer</h2>
        <label>
          Footer Tagline
          <input
            value={form.footerTagline}
            onChange={(e) => handleChange('footerTagline', e.target.value)}
          />
        </label>

        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">Save Changes</button>
          {saved && <span className="admin-saved-msg">Saved!</span>}
        </div>
      </form>
    </AdminLayout>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/pages/admin/AdminContentEditor.jsx
git commit -m "feat: add admin site content editor page"
```

---

## Task 12: Wire admin routes into App.jsx, hide public chrome on admin routes

**Files:**
- Modify: `src/App.jsx`

(The footer's "Admin" link and remaining live-data wiring happen together in Task 13, Step 6, to avoid editing `Footer.jsx` twice.)

- [ ] **Step 1: Rewrite `src/App.jsx`**

```jsx
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import RequireAdminAuth from './components/RequireAdminAuth'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProductList from './pages/admin/AdminProductList'
import AdminProductForm from './pages/admin/AdminProductForm'
import AdminContentEditor from './pages/admin/AdminContentEditor'

export default function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <>
      {!isAdminRoute && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<RequireAdminAuth><AdminDashboard /></RequireAdminAuth>} />
          <Route path="/admin/products" element={<RequireAdminAuth><AdminProductList /></RequireAdminAuth>} />
          <Route path="/admin/products/new" element={<RequireAdminAuth><AdminProductForm /></RequireAdminAuth>} />
          <Route path="/admin/products/:id" element={<RequireAdminAuth><AdminProductForm /></RequireAdminAuth>} />
          <Route path="/admin/content" element={<RequireAdminAuth><AdminContentEditor /></RequireAdminAuth>} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingWhatsApp />}
    </>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/App.jsx
git commit -m "feat: wire up admin routes and hide public chrome on admin pages"
```

---

## Task 13: Switch Home, Shop, About, Contact, Footer, and ProductCard to live data

**Files:**
- Modify: `src/pages/Home.jsx`
- Modify: `src/pages/Shop.jsx`
- Modify: `src/pages/About.jsx`
- Modify: `src/pages/Contact.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/components/ProductCard.jsx`

- [ ] **Step 1: Update `src/components/ProductCard.jsx`**

```jsx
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
```

- [ ] **Step 2: Update the top of `src/pages/Home.jsx`**

Replace:

```jsx
import { products } from '../data/products'
```

with:

```jsx
import { useProducts } from '../hooks/useProducts'
import { useSiteContent } from '../hooks/useSiteContent'
```

Replace the `featured` constant and the start of the component body:

```jsx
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
```

And update the featured products grid to map over `displayFeatured` instead of `featured`:

```jsx
{displayFeatured.map((p, i) => (
  <Reveal key={p.id} delay={i * 80}>
    <ProductCard product={p} />
  </Reveal>
))}
```

- [ ] **Step 3: Update `src/pages/Shop.jsx`**

```jsx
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
```

- [ ] **Step 4: Update `src/pages/About.jsx`**

Add `import { useSiteContent } from '../hooks/useSiteContent'`, call `const { content } = useSiteContent()` inside the component, and replace the hardcoded `<h1>` and `<p>` in `about-hero` with `<h1>{content.aboutTitle}</h1>` and `<p>{content.aboutBody}</p>`.

- [ ] **Step 5: Update `src/pages/Contact.jsx`**

Add `import { useSiteContent } from '../hooks/useSiteContent'`, call `const { content } = useSiteContent()` inside the component, and replace the hardcoded `<h1 className="section-title">` and following `<p className="section-subtitle">` with `{content.contactTitle}` and `{content.contactSubtitle}`.

- [ ] **Step 6: Update `src/components/Footer.jsx`**

```jsx
import { Link } from 'react-router-dom'
import { WHATSAPP_URL, INSTAGRAM_URL } from '../data/constants'
import { useSiteContent } from '../hooks/useSiteContent'
import './Footer.css'

export default function Footer() {
  const { content } = useSiteContent()
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <span className="footer-logo-ring">
          <img src="/logo Misa.jpeg" alt="MisaBloom Studio" className="footer-logo" />
        </span>
        <p className="footer-tagline">{content.footerTagline}</p>
        <div className="footer-links">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <span className="footer-dot">&bull;</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram @misa.bloomstudio</a>
          <span className="footer-dot">&bull;</span>
          <Link to="/admin" className="footer-admin-link">Admin</Link>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} MisaBloom Studio &mdash; Handmade with love, one stitch at a time.</p>
      </div>
    </footer>
  )
}
```

Add to `src/components/Footer.css`:

```css
.footer-admin-link {
  opacity: 0.55;
  font-size: 0.85rem;
}

.footer-admin-link:hover {
  opacity: 1;
  color: var(--color-rose);
}
```

- [ ] **Step 7: Run the test suite**

Run: `npm run test`
Expected: PASS (8 tests: 3 filter + 3 auth + 2 label)

- [ ] **Step 8: Commit**

```bash
git add src/pages/Home.jsx src/pages/Shop.jsx src/pages/About.jsx src/pages/Contact.jsx src/components/Footer.jsx src/components/Footer.css src/components/ProductCard.jsx
git commit -m "feat: switch public pages to live product and content data"
```

---

## Task 14: Full manual verification and production build check

**Files:** none (verification only)

- [ ] **Step 1: Start the dev server**

Run: `npm run dev`

- [ ] **Step 2: Verify the admin login flow**

Open `/admin` directly — confirm it redirects to `/admin/login`. Log in with a wrong password — confirm the error message shows. Log in with `misa.bloomstudio` / `Bl00m@shariq` — confirm it redirects to `/admin` dashboard.

- [ ] **Step 3: Verify product CRUD**

Go to Products, add a new product with a name, a new custom category (e.g. "wall-hangings"), a description, an image, and a short test video. Confirm it appears in the admin product grid with a working thumbnail. Edit it, change the name, save, confirm the change persists. Go to the public `/shop` page — confirm the new product appears, its image renders, and a new filter tab for "Wall Hangings" appears automatically. Delete the test product via the two-step confirm and verify it disappears from both admin and `/shop`.

- [ ] **Step 4: Verify site content editing**

Go to Site Content, change the Hero Title and About Story, save. Visit `/` and `/about` — confirm the new text renders.

- [ ] **Step 5: Verify public chrome is hidden on admin routes**

Confirm the public Header/Footer/floating WhatsApp button do NOT appear on any `/admin/*` page, and that the admin topbar's "View Site ↗" link opens the public site in a new tab.

- [ ] **Step 6: Run the full test suite**

Run: `npm run test`
Expected: PASS (8 tests)

- [ ] **Step 7: Run a production build**

Run: `npm run build`
Expected: builds successfully with no errors

- [ ] **Step 8: Commit any final fixes found during verification, then confirm clean git status**

```bash
git status
```
