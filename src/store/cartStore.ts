import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '@/types/cart'
import type { Product } from '@/types/product'

interface CartStore {
  items: CartItem[]
  addItem: (product: Product, size: string) => void
  removeItem: (id: string, size: string) => void
  updateQty: (id: string, size: string, qty: number) => void
  clearCart: () => void
  cartCount: () => number
  cartTotal: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, size) => {
        set((state) => {
          const idx = state.items.findIndex(
            (i) => i._id === product._id && i.size === size
          )
          if (idx >= 0) {
            const updated = [...state.items]
            updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 }
            return { items: updated }
          }
          return { items: [...state.items, { ...product, size, qty: 1 }] }
        })
      },

      removeItem: (id, size) => {
        set((state) => ({
          items: state.items.filter((i) => !(i._id === id && i.size === size)),
        }))
      },

      updateQty: (id, size, qty) => {
        if (qty < 1) {
          get().removeItem(id, size)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i._id === id && i.size === size ? { ...i, qty } : i
          ),
        }))
      },

      clearCart: () => set({ items: [] }),

      cartCount: () => get().items.reduce((acc, i) => acc + i.qty, 0),

      cartTotal: () =>
        get().items.reduce((acc, i) => acc + i.price * i.qty, 0),
    }),
    { name: 'fashion_cart' }
  )
)
