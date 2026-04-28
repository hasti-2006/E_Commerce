import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '@/types/product'

interface WishlistStore {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (id: string) => void
  toggleItem: (product: Product) => void
  isWishlisted: (id: string) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        set((state) => {
          if (state.items.find((p) => p._id === product._id)) return state
          return { items: [...state.items, product] }
        })
      },

      removeItem: (id) => {
        set((state) => ({ items: state.items.filter((p) => p._id !== id) }))
      },

      toggleItem: (product) => {
        if (get().isWishlisted(product._id)) {
          get().removeItem(product._id)
        } else {
          get().addItem(product)
        }
      },

      isWishlisted: (id) => get().items.some((p) => p._id === id),
    }),
    { name: 'fashion_wishlist' }
  )
)
