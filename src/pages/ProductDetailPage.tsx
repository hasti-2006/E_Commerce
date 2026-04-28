import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import type { Product } from '@/types/product'
import { MOCK_PRODUCTS } from '@/lib/mockData'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { ProductImageGallery } from '@/components/product/ProductImageGallery'
import { SizeSelector } from '@/components/product/SizeSelector'
import { SizeGuideModal } from '@/components/ui/SizeGuideModal'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProductGrid } from '@/components/product/ProductGrid'
import { formatPrice } from '@/utils/formatPrice'
import { cn } from '@/utils/cn'

type Tab = 'description' | 'care'

const SkeletonDetail = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 pt-8 md:pt-12 pb-12 md:pb-20 px-4 md:px-8 max-w-[1400px] mx-auto">
    <div className="skeleton-shimmer" style={{ aspectRatio: '3/4' }} />
    <div>
      <div className="skeleton-shimmer h-12 mb-4 w-4/5" />
      <div className="skeleton-shimmer h-6 mb-8 w-2/5" />
      <div className="skeleton-shimmer h-4 mb-2" />
      <div className="skeleton-shimmer h-4 mb-2" />
      <div className="skeleton-shimmer h-4 w-3/5" />
    </div>
  </div>
)

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [sizeError, setSizeError] = useState(false)
  const [activeTab, setActiveTab] = useState<Tab>('description')
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setLoading(true)
    setSelectedSize(null)
    setActiveTab('description')
    const timer = setTimeout(() => {
      const found = MOCK_PRODUCTS.find((p) => p._id === id) ?? null
      setProduct(found)
      setLoading(false)
    }, 400)
    return () => clearTimeout(timer)
  }, [id])

  const handleAddToBag = () => {
    if (!selectedSize) { setSizeError(true); return }
    if (!product) return
    setSizeError(false)
    addToCart(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="pt-16">
        <SkeletonDetail />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="pt-16 text-center py-32 px-8">
        <p className="font-serif text-[64px] text-border mb-4">404</p>
        <p className="text-muted text-[16px] mb-8">Product not found.</p>
        <Button variant="outline" onClick={() => navigate('/shop')}>
          Back to Shop
        </Button>
      </div>
    )
  }

  const wishlisted = isWishlisted(product._id)
  const relatedProducts = MOCK_PRODUCTS.filter((p) => p._id !== product._id).slice(0, 4)

  return (
    <div className="pt-16">

      {/* Breadcrumb */}
      <div className="px-4 md:px-8 py-4 md:py-5 border-b border-border max-w-[1400px] mx-auto">
        <p className="text-[12px] text-muted">
          <button
            onClick={() => navigate('/')}
            className="bg-transparent border-none cursor-pointer text-muted hover:text-ink transition-colors font-sans text-[12px] p-0"
          >
            Home
          </button>
          {' / '}
          <button
            onClick={() => navigate('/shop')}
            className="bg-transparent border-none cursor-pointer text-muted hover:text-ink transition-colors font-sans text-[12px] p-0"
          >
            Shop
          </button>
          {' / '}
          <span className="text-ink">{product.name}</span>
        </p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-12">

        {/* Gallery */}
        <ProductImageGallery imgs={product.imgs} name={product.name} />

        {/* Details */}
        <div className="animate-fade-up">
          {product.tag && (
            <div className="mb-2">
              <Badge tag={product.tag} />
            </div>
          )}

          <h1 className="font-serif font-normal text-[30px] md:text-[40px] leading-[1.15] mb-3">
            {product.name}
          </h1>
          <p className="text-[12px] text-muted tracking-[0.08em] mb-4 md:mb-5">{product.color}</p>
          <p className="price text-[24px] md:text-[28px] mb-6 md:mb-8">{formatPrice(product.price)}</p>

          {/* Size selector */}
          <div className="mb-6">
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onSelect={(sz) => { setSelectedSize(sz); setSizeError(false) }}
              error={sizeError}
              onSizeGuideClick={() => setSizeGuideOpen(true)}
            />
          </div>

          {/* CTA row */}
          <div className="flex gap-3 mb-8">
            <Button fullWidth onClick={handleAddToBag} className="flex-1">
              {added ? 'Added to Bag ✓' : 'Add to Bag'}
            </Button>
            <button
              onClick={() => toggleWishlist(product)}
              className={cn(
                'w-[52px] h-[52px] border flex-shrink-0 bg-transparent cursor-pointer text-xl',
                'transition-all duration-200',
                wishlisted
                  ? 'border-ink text-ink'
                  : 'border-border text-muted hover:border-ink hover:text-ink'
              )}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            >
              {wishlisted ? '♥' : '♡'}
            </button>
          </div>

          {/* Tabs */}
          <div className="border-t border-border pt-6">
            <div className="flex gap-8 mb-5">
              {(['description', 'care'] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'bg-transparent border-none cursor-pointer font-sans',
                    'pb-1.5 text-[11px] tracking-[0.15em] uppercase transition-all duration-200',
                    activeTab === tab
                      ? 'border-b border-ink text-ink'
                      : 'border-b border-transparent text-muted hover:text-ink'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
            <p className="text-[14px] text-muted leading-[1.9]">
              {activeTab === 'description' ? product.description : product.care}
            </p>
          </div>

          {/* Meta rows */}
          <div className="mt-8 pt-5 border-t border-border space-y-2.5">
            {[
              { label: 'SKU',      value: `MSN-${product._id.padStart(4, '0')}` },
              { label: 'Category', value: product.category },
              { label: 'Stock',    value: `${product.stock} available` },
            ].map((m) => (
              <div key={m.label} className="flex justify-between">
                <span className="text-[12px] text-muted tracking-[0.08em]">{m.label}</span>
                <span className="text-[12px]">{m.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="border-t border-border max-w-[1400px] mx-auto px-4 md:px-8 py-10 md:py-16 mb-8">
        <h2 className="font-serif font-light text-[26px] md:text-[32px] mb-7 md:mb-10">
          You May Also Like
        </h2>
        <ProductGrid products={relatedProducts} />
      </div>

      {/* Size guide modal */}
      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  )
}
