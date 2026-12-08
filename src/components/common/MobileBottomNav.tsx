import { Grid2x2, Home, Search, ShoppingCart, User } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

export function MobileBottomNav() {
  const location = useLocation()
  const totalItems = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  )
  const setMobileDrawerOpen = useUIStore((s) => s.setMobileDrawerOpen)
  const setMobileSearchOpen = useUIStore((s) => s.setMobileSearchOpen)
  const setAccountSheetOpen = useUIStore((s) => s.setAccountSheetOpen)
  const isMobileDrawerOpen = useUIStore((s) => s.isMobileDrawerOpen)
  const isMobileSearchOpen = useUIStore((s) => s.isMobileSearchOpen)
  const isAccountSheetOpen = useUIStore((s) => s.isAccountSheetOpen)

  const isHome =
    location.pathname === '/' &&
    !isMobileDrawerOpen &&
    !isMobileSearchOpen &&
    !isAccountSheetOpen
  const isCategories =
    (location.pathname.startsWith('/category') ||
      location.pathname === '/shop' ||
      isMobileDrawerOpen) &&
    !isMobileSearchOpen &&
    !isAccountSheetOpen
  const isCart = location.pathname === '/cart'
  const isAccount =
    (location.pathname.startsWith('/account') || isAccountSheetOpen) &&
    !isMobileSearchOpen

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur-md safe-pb md:hidden"
    >
      <div className="grid h-16 grid-cols-5 items-stretch">
        <Link
          to="/"
          className={cn(
            'relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
            isHome ? 'font-semibold text-primary' : 'text-text-muted'
          )}
        >
          {isHome && (
            <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />
          )}
          <Home className="h-5 w-5" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileDrawerOpen(true)}
          className={cn(
            'relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
            isCategories ? 'font-semibold text-primary' : 'text-text-muted'
          )}
        >
          {isCategories && (
            <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />
          )}
          <Grid2x2 className="h-5 w-5" aria-hidden="true" />
          <span>Categories</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileSearchOpen(true)}
          className={cn(
            'relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
            isMobileSearchOpen ? 'font-semibold text-primary' : 'text-text-muted'
          )}
        >
          {isMobileSearchOpen && (
            <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />
          )}
          <Search className="h-5 w-5" aria-hidden="true" />
          <span>Search</span>
        </button>

        <Link
          to="/cart"
          className={cn(
            'relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
            isCart ? 'font-semibold text-primary' : 'text-text-muted'
          )}
        >
          {isCart && (
            <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />
          )}
          <span className="relative">
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {totalItems}
              </span>
            )}
          </span>
          <span>Cart</span>
        </Link>

        <button
          type="button"
          onClick={() => setAccountSheetOpen(true)}
          className={cn(
            'relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
            isAccount ? 'font-semibold text-primary' : 'text-text-muted'
          )}
        >
          {isAccount && (
            <span className="absolute top-0 h-0.5 w-8 rounded-full bg-primary" />
          )}
          <User className="h-5 w-5" aria-hidden="true" />
          <span>Account</span>
        </button>
      </div>
    </nav>
  )
}
