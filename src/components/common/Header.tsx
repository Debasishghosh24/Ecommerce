import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Menu, Search } from 'lucide-react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { Link, useNavigate } from 'react-router'
import { AccountDropdown } from '@/features/account/components/AccountDropdown'
import { useSearchApiProducts } from '@/features/products/hooks/useProducts'
import { useDebounce } from '@/hooks/useDebounce'
import { FALLBACK_PRODUCT_IMAGE } from '@/services/productService'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn } from '@/utils/cn'
import { formatINR } from '@/utils/currency'

export function Header() {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [hideTopRow, setHideTopRow] = useState(false)
  const lastScrollY = useRef(0)
  const searchWrapperRef = useRef<HTMLFormElement | null>(null)
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const setMobileDrawerOpen = useUIStore((s) => s.setMobileDrawerOpen)
  const setMobileSearchOpen = useUIStore((s) => s.setMobileSearchOpen)
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  )
  const wishlistCount = useWishlistStore((state) => state.ids.length)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = lastScrollY.current
    lastScrollY.current = latest
    if (latest <= 48) {
      if (hideTopRow) setHideTopRow(false)
      return
    }
    if (latest > prev + 6 && latest > 72) {
      if (!hideTopRow) setHideTopRow(true)
    } else if (latest < prev - 6) {
      if (hideTopRow) setHideTopRow(false)
    }
  })

  const debouncedQuery = useDebounce(query, 400)
  const { data: searchResult, isLoading: searchLoading } = useSearchApiProducts(
    debouncedQuery,
    6
  )
  const suggestions = searchResult?.products ?? []

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSuggestions(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    setShowSuggestions(false)
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/shop')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 text-gray-900 backdrop-blur-md safe-pt md:static md:bg-white md:backdrop-blur-none">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 py-2 md:flex-nowrap md:gap-4 md:px-6 md:py-3 lg:gap-8">
        {/* Left: Hamburger (mobile) + Logo */}
        <div
          className={cn(
            'flex items-center gap-2 transition-all duration-200 md:max-h-none md:opacity-100',
            hideTopRow
              ? 'max-h-0 overflow-hidden opacity-0 md:overflow-visible'
              : 'max-h-14 opacity-100'
          )}
        >
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open navigation menu"
            className="-ml-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-text transition-colors hover:bg-surface-muted md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link to="/" className="flex shrink-0 items-center gap-2">
            <svg className="h-8 w-8 md:h-9 md:w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path
                d="M12 11V9a6 6 0 0 1 12 0v2"
                stroke="#374151"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect x="6" y="10" width="24" height="21" rx="4" fill="#FACC15" />
              <path
                d="M14.5 16.5 18 20l3.5-3.5"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display text-xl font-extrabold tracking-tight md:text-2xl">
              <span className="text-text">Mega</span>
              <span className="text-primary">Mart</span>
            </span>
          </Link>
        </div>

        {/* Mobile Search Trigger (opens full-screen search overlay) */}
        <div className="order-3 w-full pb-1 md:hidden">
          <button
            type="button"
            onClick={() => setMobileSearchOpen(true)}
            className="flex h-11 w-full items-center gap-2.5 rounded-full border border-gray-200 bg-[#F8FAFC] px-4 text-left text-sm text-gray-500 transition-colors active:bg-gray-100"
            aria-label="Open search"
          >
            <Search className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
            <span className="truncate">Search for products, brands and more...</span>
          </button>
        </div>

        {/* Tablet & Desktop Search Bar */}
        <form
          ref={searchWrapperRef}
          onSubmit={handleSearch}
          className="relative order-2 hidden w-full items-center rounded-full border border-gray-200 bg-[#F8FAFC] p-1 pl-4 md:flex md:max-w-md md:flex-1 lg:max-w-2xl"
        >
          <svg
            className="h-4 w-4 shrink-0 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="search"
            value={query}
            onFocus={() => {
              if (query.trim().length > 0) setShowSuggestions(true)
            }}
            onChange={(e) => {
              setQuery(e.target.value)
              setShowSuggestions(e.target.value.trim().length > 0)
            }}
            placeholder="Search for products, brands and more..."
            aria-label="Search for products, brands and more"
            className="h-9 flex-1 bg-transparent px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
          />
          <button
            type="submit"
            className="h-9 shrink-0 cursor-pointer rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover lg:px-6"
          >
            Search
          </button>

          {/* Live Debounced Search Suggestions */}
          {showSuggestions && debouncedQuery.trim().length > 0 && (
            <div className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
              {searchLoading ? (
                <div className="space-y-2 p-3">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-11 animate-pulse rounded-xl bg-surface-muted"
                    />
                  ))}
                </div>
              ) : suggestions.length === 0 ? (
                <p className="px-4 py-3 text-xs text-text-muted">
                  No products found for &ldquo;{debouncedQuery}&rdquo;
                </p>
              ) : (
                <ul className="divide-y divide-border/60">
                  {suggestions.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => setShowSuggestions(false)}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-primary/[0.06]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            width={40}
                            height={40}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_PRODUCT_IMAGE
                            }}
                            className="h-10 w-10 shrink-0 rounded-lg bg-surface-muted object-contain p-0.5"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-text">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-text-muted">{item.brand}</p>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-primary tabular-nums">
                          {formatINR(item.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </form>

        {/* Right Actions: Account (md+), Wishlist, Cart */}
        <div
          className={cn(
            'order-2 flex items-center gap-1 transition-all duration-200 md:order-3 md:max-h-none md:gap-4 md:opacity-100 lg:gap-7',
            hideTopRow
              ? 'max-h-0 overflow-hidden opacity-0 md:overflow-visible'
              : 'max-h-14 opacity-100'
          )}
        >
          <AccountDropdown />

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 text-text-muted transition-colors hover:text-primary md:min-h-0 md:min-w-0"
          >
            <span className="relative">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                />
              </svg>
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={reduceMotion ? false : { scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </span>
            <span className="hidden text-[11px] font-medium lg:inline">Wishlist</span>
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 text-text-muted transition-colors hover:text-primary md:min-h-0 md:min-w-0"
          >
            <span className="relative">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <motion.span
                key={totalItems}
                initial={reduceMotion ? false : { scale: 0.65 }}
                animate={reduceMotion ? { scale: 1 } : { scale: [0.65, 1.35, 0.92, 1] }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground"
              >
                {totalItems}
              </motion.span>
            </span>
            <span className="hidden text-[11px] font-medium lg:inline">Cart</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
