import { useWishlistStore } from '@/store/wishlistStore'
import type { Product } from '@/types/product'

export const useWishlist = () => {
  const { items, toggleItem, isWishlisted } = useWishlistStore()

  return {
    wishlistItems: items,
    toggleWishlist: (product: Product) => toggleItem(product),
    isWishlisted,
  }
}
