import { useState, useEffect, useCallback } from 'react'
import { loadProducts, insertProduct, updateProductRow, deleteProductRow } from '../lib/db'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    loadProducts()
      .then((list) => {
        if (active) setProducts(list)
      })
      .catch((err) => {
        console.error('Failed to load products:', err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const addProduct = useCallback(async (product) => {
    const withId = { ...product, id: product.id || crypto.randomUUID() }
    const saved = await insertProduct(withId)
    setProducts((prev) => [...prev, saved])
    return saved
  }, [])

  const updateProduct = useCallback(async (id, updates) => {
    const saved = await updateProductRow(id, updates)
    setProducts((prev) => prev.map((p) => (p.id === id ? saved : p)))
  }, [])

  const deleteProduct = useCallback(async (id) => {
    await deleteProductRow(id)
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  return { products, loading, addProduct, updateProduct, deleteProduct }
}
