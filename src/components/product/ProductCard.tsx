import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Product } from '@/types/product'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/utils/formatPrice'
import { cn } from '@/utils/cn'

interface ProductCardProps {
  product: Product
  index?: number
}

const staggerClass = (i: number) => {
  const map: Record<number, string> = {
    0: 'animate-stagger-1',
    1: 'animate-stagger-2',
    2: 'animate-stagger-3',
    3: 'animate-stagger-4',
    4: 'animate-stagger-5',
    5: 'animate-stagger-6',
  }
  return map[Math.min(i, 5)] ?? 'animate-stagger-6'
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const [hovered, setHovered] = useState(false)
  const wishlisted = isWishlisted(product._id)

  return (
    <div
      className={cn('cursor-pointer animate-fade-up', staggerClass(index))}
    >
      {/* Image wrapper */}
      <div
        className="img-hover relative mb-[14px] overflow-hidden bg-[#f0ede8]"
        style={{ aspectRatio: '3/4' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => navigate(`/product/${product._id}`)}
      >
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover block"
        />

        {/* Tag badge */}
        {product.tag && (
          <div className="absolute top-3 left-3">
            <Badge tag={product.tag} />
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product) }}
          className={cn(
            'absolute top-3 right-3 w-9 h-9 bg-white border border-border',
            'flex items-center justify-center text-base cursor-pointer',
            'transition-all duration-200',
            wishlisted ? 'text-ink' : 'text-muted',
            hovered ? 'opacity-100' : 'opacity-0'
          )}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlisted ? '♥' : '♡'}
        </button>

        {/* Quick-add panel */}
        <div
          className={cn(
            'absolute bottom-0 left-0 right-0 bg-cream/95 px-4 py-3',
            'border-t border-border transition-transform duration-300',
            'ease-[cubic-bezier(0.22,1,0.36,1)]',
            hovered ? 'translate-y-0' : 'translate-y-full'
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-[10px] tracking-[0.12em] uppercase text-muted mb-2">
            Quick Add
          </p>
          <div className="flex gap-1.5 flex-wrap">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                onClick={() => addToCart(product, sz)}
                className="px-[10px] py-[5px] text-[11px] border border-border bg-transparent cursor-pointer tracking-[0.05em] transition-all duration-150 font-sans hover:bg-ink hover:text-white hover:border-ink"
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <div onClick={() => navigate(`/product/${product._id}`)}>
        <p className="text-[14px] mb-1 tracking-[0.02em]">{product.name}</p>
        <p className="text-[12px] text-muted mb-1.5">{product.color}</p>
        <p className="price text-[16px]">{formatPrice(product.price)}</p>
      </div>
    </div>
  )
}
