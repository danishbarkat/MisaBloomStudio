import { describe, it, expect } from 'vitest'
import {
  rowToProduct,
  productToRow,
  rowToSiteContent,
  siteContentToRow,
  defaultSiteContent,
} from './mappers'

describe('product mapping', () => {
  const row = {
    id: 'rose-bouquet',
    name: 'Crochet Rose Bouquet',
    category: 'bouquets',
    description: 'A handmade bouquet.',
    rating: '4.5',
    review_count: 12,
    size_guide: 'Approx. 10 inches tall',
    colors: [{ name: 'Blush Pink', hex: '#c97b84' }],
    images: ['/bouquet flower.jpeg'],
    videos: [],
    created_at: '2026-07-24T12:00:00+00:00',
  }

  it('maps a database row to the app product shape', () => {
    const product = rowToProduct(row)
    expect(product).toEqual({
      id: 'rose-bouquet',
      name: 'Crochet Rose Bouquet',
      category: 'bouquets',
      description: 'A handmade bouquet.',
      rating: 4.5,
      reviewCount: 12,
      sizeGuide: 'Approx. 10 inches tall',
      colors: [{ name: 'Blush Pink', hex: '#c97b84' }],
      images: ['/bouquet flower.jpeg'],
      videos: [],
      createdAt: '2026-07-24T12:00:00+00:00',
    })
  })

  it('defaults null media and numbers safely', () => {
    const product = rowToProduct({ id: 'x', name: 'X', category: 'bags' })
    expect(product.images).toEqual([])
    expect(product.videos).toEqual([])
    expect(product.colors).toEqual([])
    expect(product.rating).toBe(0)
    expect(product.reviewCount).toBe(0)
    expect(product.sizeGuide).toBe('')
  })

  it('round-trips through productToRow', () => {
    const product = rowToProduct(row)
    const backToRow = productToRow(product)
    expect(backToRow).toEqual({
      id: row.id,
      name: row.name,
      category: row.category,
      description: row.description,
      rating: 4.5,
      review_count: row.review_count,
      size_guide: row.size_guide,
      colors: row.colors,
      images: row.images,
      videos: row.videos,
    })
  })

  it('only maps keys present in a partial update', () => {
    expect(productToRow({ name: 'New Name', reviewCount: 3 })).toEqual({
      name: 'New Name',
      review_count: 3,
    })
  })
})

describe('site content mapping', () => {
  it('round-trips the default content', () => {
    const row = siteContentToRow(defaultSiteContent)
    expect(row.id).toBe(1)
    expect(rowToSiteContent(row)).toEqual(defaultSiteContent)
  })
})
