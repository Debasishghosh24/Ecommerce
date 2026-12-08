import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  Coins,
  CreditCard,
  Gift,
  LogIn,
  LogOut,
  Sparkles,
  Tag,
  User,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'
import { MenuGroup, type DropdownMenuItem } from './dropdown/MenuGroup'
import { ProfileHeaderCard } from './dropdown/ProfileHeaderCard'
import { QuickTiles } from './dropdown/QuickTiles'

const REWARDS_ITEMS: DropdownMenuItem[] = [
  { label: 'Coupons', to: '/account/coupons', icon: Tag },
  { label: 'Supercoin', to: '/account/supercoin', icon: Coins },
  {
    label: 'MegaMart Plus Zone',
    to: '/account/plus-zone',
    icon: Sparkles,
    chip: 'PLUS',
  },
  { label: 'Gift Cards', to: '/account/gift-cards', icon: Gift },
]

const PAYMENT_ITEMS: DropdownMenuItem[] = [
  { label: 'Saved Cards & Wallet', to: '/account/payments', icon: CreditCard },
]

export function AccountDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const isAccountSheetOpen = useUIStore((s) => s.isAccountSheetOpen)
  const setAccountSheetOpen = useUIStore((s) => s.setAccountSheetOpen)
  const effectiveOpen = isOpen || isAccountSheetOpen
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuContainerRef = useRef<HTMLDivElement | null>(null)
  const hoverTimerRef = useRef<number | null>(null)
  const touchStartYRef = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()
  const navigate = useNavigate()
  const location = useLocation()

  const {
    user,
    displayName,
    isLoading,
    isAuthenticated,
    logout,
    openAuthModal,
  } = useAuth()

  const closeMenu = useCallback(
    (returnFocus = false) => {
      setIsOpen(false)
      setAccountSheetOpen(false)
      if (returnFocus) {
        window.requestAnimationFrame(() => triggerRef.current?.focus())
      }
    },
    [setAccountSheetOpen]
  )

  useEffect(() => {
    if (!effectiveOpen) return

    const handlePointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        closeMenu(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeMenu(true)
        return
      }

      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'Home' ||
        e.key === 'End'
      ) {
        const container = menuContainerRef.current
        if (!container) return
        const items = Array.from(
          container.querySelectorAll<HTMLElement>('[role="menuitem"]')
        )
        if (items.length === 0) return

        e.preventDefault()
        const currentIdx = items.findIndex((el) => el === document.activeElement)
        let nextIdx = 0

        if (e.key === 'ArrowDown') {
          nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % items.length
        } else if (e.key === 'ArrowUp') {
          nextIdx =
            currentIdx <= 0 ? items.length - 1 : currentIdx - 1
        } else if (e.key === 'End') {
          nextIdx = items.length - 1
        }

        items[nextIdx]?.focus()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [effectiveOpen, closeMenu])

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current)
      }
    }
  }, [])

  const openOnHover = () => {
    if (window.matchMedia('(hover: none)').matches) return
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
    }
    setIsOpen(true)
  }

  const closeOnLeave = () => {
    if (window.matchMedia('(hover: none)').matches) return
    hoverTimerRef.current = window.setTimeout(() => setIsOpen(false), 140)
  }

  const handleLogout = async () => {
    closeMenu(false)
    await logout()
    if (location.pathname.startsWith('/account')) {
      navigate('/', { replace: true })
    }
  }

  const emailPrefix = user?.email ? user.email.split('@')[0] : displayName

  const menuContent = (
    <div ref={menuContainerRef} className="space-y-3.5 p-3.5">
      {isLoading ? (
        <div className="space-y-3">
          <div className="rounded-[20px] bg-primary/10 p-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 animate-pulse rounded-full bg-primary/20" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-28 animate-pulse rounded bg-primary/20" />
                <div className="h-3 w-36 animate-pulse rounded bg-primary/20" />
              </div>
            </div>
            <div className="mt-3.5 h-10 animate-pulse rounded-xl bg-primary/15" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
            <div className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
          </div>
        </div>
      ) : !isAuthenticated ? (
        <div className="space-y-3 rounded-2xl bg-bg p-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-text">Welcome to MegaMart</p>
            <p className="text-xs leading-relaxed text-text-muted">
              Log in to track orders and unlock rewards
            </p>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              closeMenu(false)
              openAuthModal('login')
            }}
            className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-primary"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>Login / Sign up</span>
          </button>
        </div>
      ) : (
        <>
          {/* 1. Profile Header Card */}
          <ProfileHeaderCard
            user={user}
            displayName={displayName}
            onNavigate={() => closeMenu(false)}
          />

          {/* 2. Quick-Action 2x2 Tiles */}
          <QuickTiles onNavigate={() => closeMenu(false)} />

          {/* 3. Grouped Menu List */}
          <div className="space-y-3">
            <MenuGroup
              title="Rewards & Offers"
              items={REWARDS_ITEMS}
              baseDelayIndex={4}
              onNavigate={() => closeMenu(false)}
            />
            <MenuGroup
              title="Payments"
              items={PAYMENT_ITEMS}
              baseDelayIndex={8}
              onNavigate={() => closeMenu(false)}
            />
          </div>

          {/* 4. Footer Row */}
          <div className="space-y-2 border-t border-border/80 pt-3">
            <p className="px-2 text-[11px] text-text-muted">
              Signed in as <span className="font-semibold text-text">{emailPrefix}</span>
            </p>
            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-surface-muted/70 px-3 py-2 text-sm font-semibold text-text transition-colors hover:bg-danger/10 hover:text-danger focus-visible:outline-2 focus-visible:outline-primary"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </>
      )}
    </div>
  )

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={isAuthenticated ? openOnHover : undefined}
      onMouseLeave={isAuthenticated ? closeOnLeave : undefined}
      className="relative"
    >
      {/* Account Trigger Button (opens modal when logged out, toggles dropdown when logged in) */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          if (!isAuthenticated && !isLoading) {
            openAuthModal('login')
            return
          }
          setIsOpen((prev) => !prev)
        }}
        aria-expanded={effectiveOpen}
        aria-haspopup="menu"
        aria-label="Account menu"
        className={cn(
          'hidden cursor-pointer flex-col items-center gap-0.5 rounded-xl px-1.5 py-1 text-text-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary md:flex',
          effectiveOpen && 'text-primary'
        )}
      >
        <User className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        <span className="hidden items-center gap-0.5 text-[11px] font-medium lg:flex">
          <span>Account</span>
          <ChevronDown
            className={cn(
              'h-3 w-3 transition-transform duration-200',
              effectiveOpen && 'rotate-180'
            )}
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
      </button>

      {/* Dropdown Shell (Desktop) & Bottom Sheet (Mobile <768px) */}
      <AnimatePresence>
        {effectiveOpen && (
          <>
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, y: -6, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }
              }
              transition={{ duration: 0.2, ease: 'easeOut' }}
              role="menu"
              aria-label="Account options"
              className="absolute right-0 z-50 mt-3 hidden max-h-[82vh] w-[352px] origin-top-right overflow-y-auto rounded-[24px] border border-border bg-surface shadow-[0_20px_50px_-12px_rgba(11,79,74,0.18),0_4px_14px_rgba(20,24,26,0.06)] [scrollbar-width:thin] md:block"
            >
              {/* Notch arrow */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 right-6 h-3 w-3 rotate-45 border-t border-l border-border bg-surface"
              />
              {menuContent}
            </motion.div>

            {/* Mobile Bottom Sheet (<768px) */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => closeMenu(true)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px] md:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={reduceMotion ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={reduceMotion ? undefined : { y: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onTouchStart={(e) => {
                touchStartYRef.current = e.touches[0]?.clientY ?? null
              }}
              onTouchEnd={(e) => {
                if (touchStartYRef.current === null) return
                const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current
                if (endY - touchStartYRef.current > 60) {
                  closeMenu(false)
                }
                touchStartYRef.current = null
              }}
              role="menu"
              aria-label="Account options"
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-[28px] border-t border-border bg-surface pb-4 shadow-2xl safe-pb md:hidden"
            >
              <div className="mx-auto mt-2.5 mb-0.5 h-1 w-10 rounded-full bg-border" />
              {menuContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
