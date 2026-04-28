import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '@/hooks/useProducts'
import { ProductGrid } from '@/components/product/ProductGrid'
import { cn } from '@/utils/cn'

const CATEGORIES = ['all', 'outerwear', 'dresses', 'tops', 'bottoms'] as const
type Category = (typeof CATEGORIES)[number]

export const ShopPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const urlCategory = (searchParams.get('category') as Category) || 'all'
  const urlTag = searchParams.get('tag') || undefined

  const [activeCategory, setActiveCategory] = useState<Category>(urlCategory)

  const { products, loading } = useProducts({
    category: activeCategory !== 'all' ? activeCategory : undefined,
    tag: urlTag,
  })

  const heading = urlTag ? `${urlTag}s` : 'All Collection'
  const subheading = urlTag ? urlTag : 'Collection'

  return (
    <div className="pt-16">

      {/* Page header */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-10 md:pt-[60px] pb-8 md:pb-10 border-b border-border">
        <p className="animate-fade-up text-[10px] tracking-[0.25em] uppercase text-muted mb-3">
          {subheading}
        </p>
        <h1 className="animate-fade-up animate-stagger-1 font-serif font-light text-[36px] md:text-[52px]">
          {heading}
        </h1>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        {/* Filter pills */}
        <div className="flex items-center gap-2 py-4 md:py-6 border-b border-border mb-6 md:mb-10 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-1.5 md:px-5 md:py-2 text-[11px] tracking-[0.12em] uppercase border cursor-pointer',
                'transition-all duration-200 font-sans',
                activeCategory === cat
                  ? 'border-ink bg-ink text-white'
                  : 'border-border bg-transparent text-muted hover:border-ink hover:text-ink'
              )}
            >
              {cat}
            </button>
          ))}
          <span className="ml-auto text-[13px] text-muted">
            {loading ? '—' : `${products.length} piece${products.length !== 1 ? 's' : ''}`}
          </span>
        </div>

        {/* Product grid */}
        <div className="pb-12 md:pb-20">
          <ProductGrid
            products={products}
            loading={loading}
            emptyMessage="No pieces found in this category."
          />
        </div>
      </div>
    </div>
  )
}
