import { Link } from 'react-router-dom'
import { useProducts } from '@/hooks/useProducts'
import { ProductGrid } from '@/components/product/ProductGrid'
import { Button } from '@/components/ui/Button'
import image17 from '@/assets/images/image17.jpg'
import image18 from '@/assets/images/image18.jpg'

export const HomePage: React.FC = () => {
  const { products: newArrivals, loading: loadingNew } = useProducts({ tag: 'New' })
  const { products: allProducts, loading: loadingAll } = useProducts({})

  return (
    <div className="pt-16">

      {/* ── Hero ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[92vh] border-b border-border">
        {/* Left copy */}
        <div className="flex flex-col justify-end p-8 md:p-[80px_64px] border-b md:border-b-0 md:border-r border-border">
          <p className="animate-fade-up text-[10px] tracking-[0.25em] uppercase text-muted mb-4 md:mb-6">
            SS 2026 Collection
          </p>
          <h1 className="animate-fade-up animate-stagger-1 font-serif font-light text-[clamp(36px,8vw,88px)] leading-[1.05] tracking-[-0.01em] mb-5 md:mb-8">
            The Art of<br />
            <em className="italic">Dressing Well</em>
          </h1>
          <p className="animate-fade-up animate-stagger-2 text-[14px] md:text-[15px] text-muted leading-[1.8] max-w-[360px] mb-8 md:mb-12">
            A considered collection for the modern wardrobe. Each piece made to
            last, designed to move effortlessly through every occasion.
          </p>
          <div className="animate-fade-up animate-stagger-3 flex flex-wrap gap-3 md:gap-4">
            <Button>
              <Link to="/shop" className="no-underline text-inherit">
                Shop the Collection
              </Link>
            </Button>
            <Button variant="ghost">
              <Link to="/shop?tag=New" className="no-underline text-inherit">
                New Arrivals
              </Link>
            </Button>
          </div>
        </div>

        {/* Right hero image */}
        <div className="img-hover relative overflow-hidden min-h-[50vw] md:min-h-0">
          <img
            src={image17}
            alt="SS 2025 collection"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* ── Brand values ── */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-b border-border">
        {[
          {
            icon: '◈',
            label: 'Considered Materials',
            desc: 'Natural, sustainable fabrics that feel extraordinary against the skin.',
          },
          {
            icon: '◇',
            label: 'Slow Fashion',
            desc: 'Timeless designs crafted to outlast any trend cycle.',
          },
          {
            icon: '◉',
            label: 'Artisan Made',
            desc: 'Produced in limited quantities by skilled artisans.',
          },
        ].map((v, i) => (
          <div
            key={v.label}
            className={`animate-fade-up animate-stagger-${i + 1} px-6 py-8 md:px-10 md:py-12 text-center ${
              i < 2 ? 'border-b md:border-b-0 md:border-r border-border' : ''
            }`}
          >
            <p className="text-[22px] text-muted mb-3 md:mb-4">{v.icon}</p>
            <p className="text-[11px] tracking-[0.15em] uppercase mb-2 md:mb-3">{v.label}</p>
            <p className="text-[13px] text-muted leading-[1.7]">{v.desc}</p>
          </div>
        ))}
      </section>

      {/* ── New arrivals ── */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="flex justify-between items-baseline mb-8 md:mb-12">
          <h2 className="animate-fade-up font-serif font-light text-[28px] md:text-[38px] tracking-[0.02em]">
            New Arrivals
          </h2>
          <Link
            to="/shop?tag=New"
            className="text-[11px] tracking-[0.12em] uppercase text-muted no-underline hover:text-ink transition-colors"
          >
            View All →
          </Link>
        </div>
        <ProductGrid products={newArrivals.slice(0, 4)} loading={loadingNew} />
      </section>

      {/* ── Editorial banner ── */}
      <section className="mx-4 md:mx-8 mb-12 md:mb-20 relative h-[300px] md:h-[500px] overflow-hidden">
        <div className="img-hover h-full overflow-hidden">
          <img
            src={image18}
            alt="Autumn edit"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent flex items-center px-8 md:px-20">
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/70 mb-3 md:mb-5">
              Autumn Edit
            </p>
            <h2 className="font-serif font-light text-[32px] md:text-[52px] text-white leading-[1.1] mb-5 md:mb-8">
              Refined for<br />Every Season
            </h2>
            <Button
              onClick={() => window.location.href = '/shop'}
              className="!bg-white !text-ink !border-white hover:!bg-cream"
            >
              Explore the Edit
            </Button>
          </div>
        </div>
      </section>

      {/* ── Full collection preview ── */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 pb-12 md:pb-20">
        <div className="flex justify-between items-baseline mb-8 md:mb-12">
          <h2 className="animate-fade-up font-serif font-light text-[28px] md:text-[38px]">
            The Collection
          </h2>
          <Link
            to="/shop"
            className="text-[11px] tracking-[0.12em] uppercase text-muted no-underline hover:text-ink transition-colors"
          >
            Shop All →
          </Link>
        </div>
        <ProductGrid products={allProducts.slice(4, 8)} loading={loadingAll} />
      </section>
    </div>
  )
}