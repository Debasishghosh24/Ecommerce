import { useEffect, useRef } from 'react'
import {
  ChevronRight,
  Grid2x2,
  Heart,
  Home,
  Laptop,
  LogIn,
  LogOut,
  MapPin,
  Package,
  Percent,
  Shirt,
  Smartphone,
  Sofa,
  Sparkles,
  Tag,
  Trophy,
  User,
  X,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

const categoryLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/deals', label: 'Deals of the Day', icon: Percent },
  { to: '/category/mobiles', label: 'Mobiles', icon: Smartphone },
  { to: '/category/electronics', label: 'Electronics', icon: Laptop },
  { to: '/category/fashion', label: 'Fashion', icon: Shirt },
  { to: '/category/home-living', label: 'Home & Living', icon: Sofa },
  { to: '/category/beauty', label: 'Beauty', icon: Sparkles },
  { to: '/category/sports', label: 'Sports', icon: Trophy },
  { to: '/more', label: 'More Services', icon: Grid2x2 },
]

const accountLinks = [
  { to: '/account/profile', label: 'My Profile', icon: User },
  { to: '/account/orders', label: 'My Orders', icon: Package },
  { to: '/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/addresses', label: 'Saved Addresses', icon: MapPin },
  { to: '/account/coupons', label: 'Coupons & Offers', icon: Tag },
]

export function MobileDrawer() {
  const isOpen = useUIStore((s) => s.isMobileDrawerOpen)
  const setOpen = useUIStore((s) => s.setMobileDrawerOpen)
  const { user, displayName, isAuthenticated, logout, openAuthModal } = useAuth()
  const reduceMotion = useReducedMotion()
  const location = useLocation()
  const drawerRef = useRef<HTMLElement | null>(null)
  const touchStartX = useRef<number | null>(null)

  // Close drawer on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.search, setOpen])

  // Body scroll lock, Esc key, and focus trap
  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

    const timer = window.setTimeout(() => {
      const first = drawerRef.current?.querySelector<HTMLElement>(focusableSelector)
      first?.focus()
    }, 30)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        return
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector)
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, setOpen])

  const initials = (displayName || 'M')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.aside
            ref={drawerRef}
            initial={reduceMotion ? { opacity: 0 } : { x: '-100%' }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
              if (touchStartX.current - endX > 56) {
                setOpen(false)
              }
              touchStartX.current = null
            }}
            className="fixed inset-y-0 left-0 flex h-dvh w-[85%] max-w-[340px] flex-col bg-surface shadow-2xl safe-pt safe-pb"
          >
            {/* User Card */}
            <div className="relative flex items-center justify-between gap-3 bg-gradient-to-br from-primary to-primary-hover px-4 py-4 text-primary-foreground">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold ring-2 ring-accent/70">
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt={displayName}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>
                <div className="min-w-0">
                  {isAuthenticated ? (
                    <>
                      <p className="truncate text-sm font-bold">{displayName}</p>
                      <p className="truncate text-xs text-white/75 wrap-anywhere">
                        {user?.email}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-bold">Welcome to MegaMart</p>
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false)
                          openAuthModal('login')
                        }}
                        className="mt-0.5 text-xs font-semibold text-accent underline underline-offset-2"
                      >
                        Sign in or Register
                      </button>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Links */}
            <div className="flex-1 overflow-y-auto px-3 py-4">
              <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Shop Categories
              </p>
              <ul className="space-y-0.5">
                {categoryLinks.map((item) => {
                  const Icon = item.icon
                  const active = location.pathname === item.to
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                          active
                            ? 'bg-primary/10 font-semibold text-primary'
                            : 'text-text hover:bg-surface-muted'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 text-text-muted" />
                      </Link>
                    </li>
                  )
                })}
              </ul>

              <div className="my-4 border-t border-border" />

              <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                My Account
              </p>
              <ul className="space-y-0.5">
                {accountLinks.map((item) => {
                  const Icon = item.icon
                  const active = location.pathname === item.to
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                          active
                            ? 'bg-primary/10 font-semibold text-primary'
                            : 'text-text hover:bg-surface-muted'
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 text-text-muted" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Footer Action */}
            <div className="border-t border-border p-3">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setOpen(false)
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-danger/25 bg-danger/[0.06] px-4 py-2.5 text-sm font-semibold text-danger transition-colors hover:bg-danger/10"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    openAuthModal('login')
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <LogIn className="h-4 w-4" />
                  Sign In / Sign Up
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
