import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUIStore } from '@/store/uiStore'
import { useCart } from '@/hooks/useCart'
import { CartItem } from './CartItem'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/utils/formatPrice'

export const CartDrawer: React.FC = () => {
  const { cartOpen, closeCart } = useUIStore()
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCart()
  const navigate = useNavigate()
  const [closing, setClosing] = useState(false)

  const handleClose = () => {
    setClosing(true)
    setTimeout(() => {
      setClosing(false)
      closeCart()
    }, 350)
  }

  const handleCheckout = () => {
    handleClose()
    setTimeout(() => navigate('/checkout'), 400)
  }

  if (!cartOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-ink/30 z-[199] animate-fade-in"
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-cream z-[200] flex flex-col border-l border-border ${
          closing ? 'animate-slide-out-right' : 'animate-slide-in-right'
        }`}
      >
        {/* Header */}
        <div className="px-7 py-6 border-b border-border flex justify-between items-center">
          <span className="text-[11px] tracking-[0.18em] uppercase">
            Your Bag
            {cartItems.length > 0 && (
              <span className="text-muted ml-1">
                ({cartItems.reduce((a, i) => a + i.qty, 0)})
              </span>
            )}
          </span>
          <button
            onClick={handleClose}
            className="bg-transparent border-none cursor-pointer text-xl text-muted hover:text-ink transition-colors leading-none"
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-7 py-5">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <p className="text-4xl text-border">∅</p>
              <p className="text-muted text-[13px]">Your bag is empty</p>
              <Button variant="outline" onClick={handleClose}>
                Continue Shopping
              </Button>
            </div>
          ) : (
            cartItems.map((item) => (
              <CartItem
                key={`${item._id}-${item.size}`}
                item={item}
                onRemove={removeFromCart}
                onUpdateQty={updateQty}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="px-7 py-5 border-t border-border">
            <div className="flex justify-between mb-5">
              <span className="text-[12px] tracking-[0.1em] uppercase text-muted">
                Subtotal
              </span>
              <span className="price text-[18px]">{formatPrice(cartTotal)}</span>
            </div>
            <p className="text-[11px] text-muted mb-4 text-center">
              Complimentary shipping on orders above ₹10,000
            </p>
            <Button fullWidth onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
