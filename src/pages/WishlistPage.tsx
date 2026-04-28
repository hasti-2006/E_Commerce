import { useNavigate } from 'react-router-dom'
import { useWishlist } from '@/hooks/useWishlist'
import { ProductGrid } from '@/components/product/ProductGrid'
import { Button } from '@/components/ui/Button'

export const WishlistPage: React.FC = () => {
  const { wishlistItems } = useWishlist()
  const navigate = useNavigate()

  return (
    <div className="pt-16">

      {/* Page header */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-10 md:pt-[60px] pb-8 md:pb-10 border-b border-border">
        <p className="animate-fade-up text-[10px] tracking-[0.25em] uppercase text-muted mb-3">
          Saved
        </p>
        <h1 className="animate-fade-up animate-stagger-1 font-serif font-light text-[36px] md:text-[52px]">
          Wishlist
        </h1>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-12 pb-12 md:pb-20">
        {wishlistItems.length === 0 ? (
          <div className="animate-fade-up text-center py-20">
            <p className="text-[48px] text-border mb-5">♡</p>
            <h2 className="font-serif font-light text-[28px] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-[14px] text-muted mb-8">
              Save pieces you love to return to later
            </p>
            <Button variant="outline" onClick={() => navigate('/shop')}>
              Browse the Collection
            </Button>
          </div>
        ) : (
          <>
            <p className="text-[13px] text-muted mb-8">
              {wishlistItems.length}{' '}
              {wishlistItems.length === 1 ? 'piece' : 'pieces'} saved
            </p>
            <ProductGrid products={wishlistItems} />
          </>
        )}
      </div>
    </div>
  )
}
