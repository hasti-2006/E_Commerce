import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types/user'

interface UIStore {
  cartOpen: boolean
  searchOpen: boolean
  user: User | null
  openCart: () => void
  closeCart: () => void
  setSearchOpen: (open: boolean) => void
  setUser: (user: User) => void
  logout: () => void
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      cartOpen: false,
      searchOpen: false,
      user: null,

      openCart: () => set({ cartOpen: true }),
      closeCart: () => set({ cartOpen: false }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'fashion_ui',
      partialize: (state) => ({ user: state.user }),
    }
  )
)
