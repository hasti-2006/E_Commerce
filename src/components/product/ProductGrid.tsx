import type { Product } from '@/types/product'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: Product[]
  loading?: boolean
  emptyMessage?: string
}

const SkeletonCard = () => (
  <div>
    <div
      className="skeleton-shimmer mb-[14px]"
      style={{ aspectRatio: '3/4' }}
    />
    <div className="skeleton-shimmer h-4 mb-2 w-[70%]" />
    <div className="skeleton-shimmer h-3 mb-2 w-[40%]" />
    <div className="skeleton-shimmer h-4 w-[50%]" />
  </div>
)

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading = false,
  emptyMessage = 'No pieces found.',
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="col-span-2 md:col-span-4 text-center py-20">
        <p className="text-5xl text-border mb-4">∅</p>
        <p className="text-muted text-[14px]">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {products.map((product, i) => (
        <ProductCard key={product._id} product={product} index={i} />
      ))}
    </div>
  )
}
