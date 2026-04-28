import { useState, useEffect, useRef } from 'react'
import { useProducts } from '@/hooks/useProducts'
import { ProductGrid } from '@/components/product/ProductGrid'

const SUGGESTIONS = ['Cashmere', 'Silk', 'Outerwear', 'Dresses', 'Ivory', 'Bestseller']

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  // Autofocus on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Debounce 300 ms
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300)
    return () => clearTimeout(timer)
  }, [query])

  const { products, loading } = useProducts({ search: debouncedQuery || undefined })

  const hasQuery = debouncedQuery.trim().length > 0

  return (
    <div className="pt-16">

      {/* Search bar */}
      <div className="border-b border-border px-4 md:px-8 py-8 md:py-12">
        <div className="max-w-[640px] mx-auto">
          <div className="flex items-center gap-3 md:gap-4 border-b border-ink pb-3">
            <span className="text-[20px] md:text-[22px] text-muted">⌕</span>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces, colours, categories..."
              className="flex-1 bg-transparent border-none outline-none text-[18px] md:text-[22px] font-serif font-light text-ink tracking-[0.02em] placeholder:text-border"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="bg-transparent border-none cursor-pointer text-[18px] text-muted hover:text-ink transition-colors"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results area */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-12 pb-12 md:pb-20">

        {/* No query — show suggestions */}
        {!hasQuery && (
          <div className="animate-fade-up text-center py-10">
            <p className="text-[14px] text-muted mb-6">
              Try searching for "cashmere", "dresses", or "ivory"
            </p>
            <div className="flex gap-2 justify-center flex-wrap">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setQuery(s)}
                  className="px-5 py-2 border border-border bg-transparent text-[13px] text-muted cursor-pointer transition-all duration-200 font-sans hover:border-ink hover:text-ink"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Has query — show results */}
        {hasQuery && (
          <>
            <p className="text-[13px] text-muted mb-8">
              {loading
                ? 'Searching…'
                : `${products.length} result${products.length !== 1 ? 's' : ''} for "${debouncedQuery}"`
              }
            </p>
            <ProductGrid
              products={products}
              loading={loading}
              emptyMessage={`No results found for "${debouncedQuery}"`}
            />
          </>
        )}
      </div>
    </div>
  )
}
