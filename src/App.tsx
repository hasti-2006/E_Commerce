import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/cart/CartDrawer'

// Lazy-loaded pages
const HomePage          = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })))
const ShopPage          = lazy(() => import('@/pages/ShopPage').then((m) => ({ default: m.ShopPage })))
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })))
const WishlistPage      = lazy(() => import('@/pages/WishlistPage').then((m) => ({ default: m.WishlistPage })))
const CheckoutPage      = lazy(() => import('@/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })))
const SearchPage        = lazy(() => import('@/pages/SearchPage').then((m) => ({ default: m.SearchPage })))
const LoginPage         = lazy(() => import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })))

// Page skeleton fallback
const PageFallback = () => (
  <div className="pt-16 min-h-screen flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-8 h-8 border border-border border-t-ink rounded-full animate-spin" />
      <p className="text-[11px] tracking-[0.15em] uppercase text-muted">Loading</p>
    </div>
  </div>
)

// 404 page
const NotFoundPage = () => (
  <div className="pt-16 min-h-screen flex items-center justify-center px-8">
    <div className="text-center animate-fade-up">
      <p className="font-serif text-[80px] text-border leading-none mb-4">404</p>
      <h1 className="font-serif font-light text-[32px] mb-3">Page not found</h1>
      <p className="text-[14px] text-muted mb-8">
        The page you're looking for doesn't exist.
      </p>
      <a
        href="/"
        className="text-[11px] tracking-[0.15em] uppercase text-ink no-underline border-b border-ink pb-0.5 hover:text-muted hover:border-muted transition-colors"
      >
        Return Home
      </a>
    </div>
  </div>
)

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  import('react').then(({ useEffect }) => {
    useEffect(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }, [pathname])
  })
  return null
}

// Inner app (needs router context)
const AppInner = () => {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main
        key={pathname}
        className="flex-1 animate-fade-in"
      >
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/"               element={<HomePage />} />
            <Route path="/shop"           element={<ShopPage />} />
            <Route path="/product/:id"    element={<ProductDetailPage />} />
            <Route path="/wishlist"       element={<WishlistPage />} />
            <Route path="/checkout"       element={<CheckoutPage />} />
            <Route path="/search"         element={<SearchPage />} />
            <Route path="/login"          element={<LoginPage />} />
            <Route path="*"               element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {/* Cart drawer always mounted */}
      <CartDrawer />
    </div>
  )
}

export const App = () => {
  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true }}>
      <AppInner />
    </BrowserRouter>
  )
}
