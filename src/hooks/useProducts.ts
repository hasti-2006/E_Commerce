import { useState, useEffect } from 'react'
import type { Product } from '@/types/product'
import { MOCK_PRODUCTS } from '@/lib/mockData'

interface UseProductsOptions {
  category?: string
  search?: string
  tag?: string
}

interface UseProductsReturn {
  products: Product[]
  loading: boolean
  error: string | null
}

export const useProducts = (options: UseProductsOptions = {}): UseProductsReturn => {
  const { category, search, tag } = options
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    // Simulate API call — replace with:
    // api.get<Product[]>(`/api/products?${new URLSearchParams({ category, search }).toString()}`)
    const timer = setTimeout(() => {
      try {
        let filtered = [...MOCK_PRODUCTS]
        if (category && category !== 'all') {
          filtered = filtered.filter((p) => p.category === category)
        }
        if (search) {
          const q = search.toLowerCase()
          filtered = filtered.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.color.toLowerCase().includes(q)
          )
        }
        if (tag) {
          filtered = filtered.filter((p) => p.tag === tag)
        }
        setProducts(filtered)
      } catch {
        setError('Failed to load products')
      } finally {
        setLoading(false)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [category, search, tag])

  return { products, loading, error }
}
