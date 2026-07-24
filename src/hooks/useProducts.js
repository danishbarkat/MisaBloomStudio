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
