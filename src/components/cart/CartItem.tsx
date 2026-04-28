import type { CartItem as CartItemType } from '@/types/cart'
import { formatPrice } from '@/utils/formatPrice'

interface CartItemProps {
  item: CartItemType
  onRemove: (id: string, size: string) => void
  onUpdateQty: (id: string, size: string, qty: number) => void
}

export const CartItem: React.FC<CartItemProps> = ({ item, onRemove, onUpdateQty }) => {
  return (
    <div className="flex gap-4 pb-5 mb-5 border-b border-border animate-fade-up">
      {/* Thumbnail */}
      <div className="img-hover w-20 h-[100px] flex-shrink-0 overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1">
        <p className="text-[13px] mb-1">{item.name}</p>
        <p className="text-[11px] text-muted tracking-[0.08em] mb-2">
          {item.color} · Size {item.size}
        </p>
        <p className="price text-[15px] mb-3">{formatPrice(item.price)}</p>

        {/* Qty controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onUpdateQty(item._id, item.size, item.qty - 1)}
            className="w-7 h-7 border border-border bg-transparent cursor-pointer text-sm text-muted hover:border-ink hover:text-ink transition-colors"
          >
            −
          </button>
          <span className="text-[13px] min-w-[16px] text-center">{item.qty}</span>
          <button
            onClick={() => onUpdateQty(item._id, item.size, item.qty + 1)}
            className="w-7 h-7 border border-border bg-transparent cursor-pointer text-sm text-muted hover:border-ink hover:text-ink transition-colors"
          >
            +
          </button>
          <button
            onClick={() => onRemove(item._id, item.size)}
            className="ml-auto bg-transparent border-none cursor-pointer text-[11px] text-muted tracking-[0.08em] uppercase hover:text-ink transition-colors font-sans"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
