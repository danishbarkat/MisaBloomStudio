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

export function rowToProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description || '',
    rating: Number(row.rating) || 0,
    reviewCount: row.review_count || 0,
    sizeGuide: row.size_guide || '',
    colors: row.colors || [],
    images: row.images || [],
    videos: row.videos || [],
    createdAt: row.created_at,
  }
}

const productColumnMap = {
  id: 'id',
  name: 'name',
  category: 'category',
  description: 'description',
  rating: 'rating',
  reviewCount: 'review_count',
  sizeGuide: 'size_guide',
  colors: 'colors',
  images: 'images',
  videos: 'videos',
}

export function productToRow(product) {
  const row = {}
  for (const [key, column] of Object.entries(productColumnMap)) {
    if (key in product) row[column] = product[key]
  }
  return row
}

export function rowToSiteContent(row) {
  return {
    heroTitle: row.hero_title,
    heroSubtitle: row.hero_subtitle,
    aboutTitle: row.about_title,
    aboutBody: row.about_body,
    contactTitle: row.contact_title,
    contactSubtitle: row.contact_subtitle,
    footerTagline: row.footer_tagline,
  }
}

export function siteContentToRow(content) {
  return {
    id: 1,
    hero_title: content.heroTitle,
    hero_subtitle: content.heroSubtitle,
    about_title: content.aboutTitle,
    about_body: content.aboutBody,
    contact_title: content.contactTitle,
    contact_subtitle: content.contactSubtitle,
    footer_tagline: content.footerTagline,
  }
}
