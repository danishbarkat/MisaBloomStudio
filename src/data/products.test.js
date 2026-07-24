import { describe, it, expect } from 'vitest'
import { products, filterProductsByCategory, formatCategoryLabel } from './products'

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

describe('formatCategoryLabel', () => {
  it('title-cases a kebab-case category key', () => {
    expect(formatCategoryLabel('quran-covers')).toBe('Quran Covers')
  })

  it('capitalizes a single-word category key', () => {
    expect(formatCategoryLabel('bags')).toBe('Bags')
  })
})
