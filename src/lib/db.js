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

const DEFAULT_COLOR_HEX = '#c97b84'

export function normalizeProduct(product) {
  return {
    ...product,
    images: product.images || (product.image ? [product.image] : []),
    imageBlobs: product.imageBlobs || (product.imageBlob ? [product.imageBlob] : []),
    videos: product.videos || (product.video ? [product.video] : []),
    videoBlobs: product.videoBlobs || (product.videoBlob ? [product.videoBlob] : []),
    colors: (product.colors || []).map((c) =>
      typeof c === 'string' ? { name: c, hex: DEFAULT_COLOR_HEX } : c
    ),
    sizeGuide: product.sizeGuide || '',
    rating: product.rating || 0,
    reviewCount: product.reviewCount || 0,
  }
}

export async function loadProducts() {
  const stored = await get(PRODUCTS_KEY)
  if (stored && stored.length) return stored.map(normalizeProduct)
  await set(PRODUCTS_KEY, seedProducts)
  return seedProducts.map(normalizeProduct)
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
