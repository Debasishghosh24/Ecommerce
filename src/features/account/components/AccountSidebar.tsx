import {
  ChevronRight,
  CreditCard,
  FolderHeart,
  LogOut,
  Package,
  UserCog,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link, NavLink, useNavigate } from 'react-router'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn } from '@/utils/cn'
import { formatINR } from '@/utils/currency'

interface SidebarLinkItem {
  label: string
  to: string
  chipText?: string
  badgeCount?: number
}

export function AccountSidebar() {
  const { user, displayName, isLoading, logout } = useAuth()
  const wishlistCount = useWishlistStore((state) => state.ids.length)
  const reduceMotion = useReducedMotion()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/', { replace: true })
  }

  const giftBalance = formatINR(user?.giftCardBalance ?? 0)

  const groups: Array<{
    title: string
    icon: typeof UserCog
    items: SidebarLinkItem[]
  }> = [
    {
      title: 'Account Settings',
      icon: UserCog,
      items: [
        { label: 'Profile Information', to: '/account/profile' },
        { label: 'Manage Addresses', to: '/account/addresses' },
        { label: 'PAN Card Information', to: '/account/pan-card' },
      ],
    },
    {
      title: 'Payments',
      icon: CreditCard,
      items: [
        { label: 'Gift Cards', to: '/account/gift-cards', chipText: giftBalance },
        { label: 'Saved UPI', to: '/account/upi' },
        { label: 'Saved Cards', to: '/account/payments' },
      ],
    },
    {
      title: 'My Stuff',
      icon: FolderHeart,
      items: [
        { label: 'My Coupons', to: '/account/coupons' },
        { label: 'My Reviews & Ratings', to: '/account/reviews' },
        { label: 'All Notifications', to: '/account/notifications', badgeCount: 2 },
        {
          label: 'My Wishlist',
          to: '/wishlist',
          badgeCount: wishlistCount > 0 ? wishlistCount : undefined,
        },
      ],
    },
  ]

  const tabletMobilePills: SidebarLinkItem[] = [
    { label: 'Profile', to: '/account/profile' },
    { label: 'Orders', to: '/account/orders' },
    { label: 'Addresses', to: '/account/addresses' },
    { label: 'Wishlist', to: '/wishlist', badgeCount: wishlistCount || undefined },
    { label: 'Coupons', to: '/account/coupons' },
    { label: 'Payments', to: '/account/payments' },
    { label: 'Gift Cards', to: '/account/gift-cards' },
    { label: 'Notifications', to: '/account/notifications', badgeCount: 2 },
  ]

  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      {/* Tablet & Mobile Horizontal Scrollable Pill Tab Bar (<1024px) */}
      <nav
        aria-label="Account sections"
        className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden"
      >
        {tabletMobilePills.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'border border-border bg-surface text-text-muted hover:border-primary hover:text-primary'
              )
            }
          >
            <span>{item.label}</span>
            {item.badgeCount !== undefined && (
              <span className="rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                {item.badgeCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Desktop Sticky Sidebar Card (>=1024px) */}
      <nav
        aria-label="Account navigation"
        className="hidden overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-card lg:block"
      >
        {/* Compact User Row */}
        <div className="flex items-center gap-3 border-b border-border/80 px-5 py-4">
          {isLoading ? (
            <>
              <div className="h-10 w-10 animate-pulse rounded-full bg-surface-muted" />
              <div className="space-y-1.5">
                <div className="h-3.5 w-28 animate-pulse rounded bg-surface-muted" />
                <div className="h-3 w-20 animate-pulse rounded bg-surface-muted" />
              </div>
            </>
          ) : (
            <>
              <img
                src={user?.avatar}
                alt={displayName}
                className="h-10 w-10 shrink-0 rounded-full border border-border object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-text">{displayName}</p>
                <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                  MegaMart Member
                </span>
              </div>
            </>
          )}
        </div>

        {/* MY ORDERS clickable row */}
        <Link
          to="/account/orders"
          className="group flex items-center justify-between border-b border-border/80 px-5 py-3.5 transition-colors hover:bg-primary/[0.04]"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Package className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-text-muted transition-colors group-hover:text-primary">
              My Orders
            </span>
          </span>
          <ChevronRight
            className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </Link>

        {/* Grouped Sections */}
        <div className="divide-y divide-border/80">
          {groups.map((group) => {
            const GroupIcon = group.icon
            return (
              <div key={group.title} className="px-3 py-3.5">
                <div className="mb-1.5 flex items-center gap-2.5 px-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <GroupIcon
                      className="h-3.5 w-3.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-text-muted">
                    {group.title}
                  </span>
                </div>

                <ul className="space-y-0.5">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          cn(
                            'group relative flex items-center justify-between rounded-xl px-3 py-2 text-[13px] transition-all duration-150',
                            isActive
                              ? 'font-semibold text-primary'
                              : 'text-text-muted hover:translate-x-0.5 hover:bg-primary/[0.04] hover:text-text'
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {isActive && (
                              <motion.span
                                layoutId="sidebar-active-pill"
                                transition={
                                  reduceMotion
                                    ? { duration: 0 }
                                    : { type: 'spring', stiffness: 420, damping: 32 }
                                }
                                className="absolute inset-0 rounded-xl bg-primary/[0.08]"
                              />
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                              {isActive && (
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-accent"
                                />
                              )}
                              <span>{item.label}</span>
                            </span>

                            {item.chipText && (
                              <span className="relative z-10 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-bold text-success">
                                {item.chipText}
                              </span>
                            )}
                            {item.badgeCount !== undefined && (
                              <span className="relative z-10 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-accent-foreground">
                                {item.badgeCount}
                              </span>
                            )}
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Logout at bottom */}
        <div className="border-t border-border/80 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-text-muted transition-colors hover:bg-danger/10 hover:text-danger focus-visible:outline-2 focus-visible:outline-primary"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </aside>
  )
}
