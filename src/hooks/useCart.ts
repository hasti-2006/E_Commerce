import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import type { Product } from '@/types/product'

export const useCart = () => {
  const { items, addItem, removeItem, updateQty, clearCart, cartCount, cartTotal } =
    useCartStore()
  const { openCart } = useUIStore()

  const addToCart = (product: Product, size: string) => {
    addItem(product, size)
    openCart()
  }

  return {
    cartItems: items,
    addToCart,
    removeFromCart: removeItem,
    updateQty,
    clearCart,
    cartCount: cartCount(),
    cartTotal: cartTotal(),
  }
}
