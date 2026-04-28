import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '@/hooks/useCart'
import { useAuth } from '@/hooks/useAuth'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

const NAV_LINKS = [
  { label: 'Home',         to: '/' },
  { label: 'Shop',         to: '/shop' },
  { label: 'New Arrivals', to: '/shop?tag=New' },
  { label: 'Bestsellers',  to: '/shop?tag=Bestseller' },
  { label: 'Wishlist',     to: '/wishlist' },
]

export const Navbar: React.FC = () => {
  const { cartCount } = useCart()
  const { user, logout } = useAuth()
  const { openCart } = useUIStore()
  const location = useLocation()
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const isActive = (to: string) =>
    to === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(to.split('?')[0])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-[100] bg-cream transition-all duration-300',
        scrolled ? 'shadow-[0_1px_0_0_#E8E5E0]' : ''
      )}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link to="/" className="no-underline flex-shrink-0">
            <span className="font-serif font-light text-[26px] tracking-[0.28em] uppercase text-ink">
              Fashion
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 ml-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'px-4 py-2 text-[13px] font-sans font-normal no-underline',
                  'rounded-full transition-all duration-200',
                  isActive(link.to)
                    ? 'text-ink bg-[#F0EDE8]'
                    : 'text-muted hover:text-ink hover:bg-[#F5F3F0]'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop right actions */}
          <div className="hidden md:flex items-center gap-3 ml-auto">

            {/* Search */}
            <Link
              to="/search"
              aria-label="Search"
              className={cn(
                'w-9 h-9 flex items-center justify-center rounded-full no-underline',
                'text-[18px] text-muted hover:text-ink hover:bg-[#F0EDE8] transition-all duration-200'
              )}
            >
              ⌕
            </Link>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-[12px] text-muted font-sans">
                  Hi, {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={logout}
                  className={cn(
                    'px-3 py-1.5 text-[12px] font-sans rounded-full border border-border',
                    'text-muted hover:text-ink hover:border-ink transition-all duration-200',
                    'bg-transparent cursor-pointer'
                  )}
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className={cn(
                  'px-4 py-1.5 text-[12px] font-sans rounded-full border border-border no-underline',
                  'text-muted hover:text-ink hover:border-ink transition-all duration-200'
                )}
              >
                Sign In
              </Link>
            )}

            {/* Cart */}
            <button
              onClick={openCart}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer font-sans',
                'text-[13px] font-normal bg-ink text-white hover:bg-[#333]',
                'transition-all duration-200 border-none'
              )}
            >
              <span>🛍</span>
              <span>Bag</span>
              {cartCount > 0 && (
                <span className="bg-white text-ink text-[11px] font-medium w-5 h-5 rounded-full flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={openCart}
              className="relative w-9 h-9 flex items-center justify-center bg-transparent border-none cursor-pointer"
              aria-label="Open cart"
            >
              <span className="text-[20px]">🛍</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-ink text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen((p) => !p)}
              className="w-9 h-9 flex flex-col items-center justify-center gap-[5px] bg-transparent border-none cursor-pointer"
              aria-label="Toggle menu"
            >
              <span className={cn('block w-5 h-[1.5px] bg-ink transition-all duration-300', mobileOpen && 'rotate-45 translate-y-[6.5px]')} />
              <span className={cn('block w-5 h-[1.5px] bg-ink transition-all duration-300', mobileOpen && 'opacity-0')} />
              <span className={cn('block w-5 h-[1.5px] bg-ink transition-all duration-300', mobileOpen && '-rotate-45 -translate-y-[6.5px]')} />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300 bg-cream border-t border-border',
          mobileOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                'px-4 py-3 text-[14px] font-sans no-underline rounded-xl transition-all duration-200',
                isActive(link.to)
                  ? 'text-ink bg-[#F0EDE8] font-medium'
                  : 'text-muted hover:text-ink hover:bg-[#F5F3F0]'
              )}
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-3 pt-3 border-t border-border flex flex-col gap-1">
            <Link
              to="/search"
              className="px-4 py-3 text-[14px] font-sans no-underline text-muted hover:text-ink hover:bg-[#F5F3F0] rounded-xl transition-all duration-200"
            >
              Search
            </Link>
            {user ? (
              <button
                onClick={logout}
                className="px-4 py-3 text-[14px] font-sans text-left text-muted hover:text-ink bg-transparent border-none cursor-pointer rounded-xl hover:bg-[#F5F3F0] transition-all duration-200"
              >
                Sign Out ({user.name.split(' ')[0]})
              </button>
            ) : (
              <Link
                to="/login"
                className="px-4 py-3 text-[14px] font-sans no-underline text-muted hover:text-ink hover:bg-[#F5F3F0] rounded-xl transition-all duration-200"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}