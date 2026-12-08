import { useState } from 'react'
import {
  Grid2x2,
  Home,
  Laptop,
  Percent,
  Shirt,
  Smartphone,
  Sofa,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { NavLink } from 'react-router'
import { cn } from '@/utils/cn'

const navLinks = [
  { to: '/', label: 'Home', end: true, icon: Home },
  { to: '/deals', label: 'Deals', end: false, icon: Percent },
  { to: '/category/mobiles', label: 'Mobiles', end: false, icon: Smartphone },
  { to: '/category/electronics', label: 'Electronics', end: false, icon: Laptop },
  { to: '/category/fashion', label: 'Fashion', end: false, icon: Shirt },
  { to: '/category/home-living', label: 'Home & Living', end: false, icon: Sofa },
  { to: '/category/beauty', label: 'Beauty', end: false, icon: Sparkles },
  { to: '/category/sports', label: 'Sports', end: false, icon: Trophy },
  { to: '/more', label: 'More', end: false, icon: Grid2x2 },
]

export function Navbar() {
  const [compact, setCompact] = useState(false)
  const { scrollY } = useScroll()
  const reduceMotion = useReducedMotion()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 72
    if (next !== compact) setCompact(next)
  })

  return (
    <nav
      aria-label="Category navigation"
      className="relative z-30 border-b border-border bg-surface/95 text-text backdrop-blur-md transition-shadow md:sticky md:top-0"
    >
      <div className="relative mx-auto max-w-[1360px] px-3 md:px-6">
        {/* Edge fade on tablet/mobile horizontal scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-surface to-transparent lg:hidden"
        />

        <div className="flex items-center gap-2 overflow-x-auto py-2 no-scrollbar scroll-smooth snap-x snap-mandatory md:gap-6 md:py-0 lg:gap-7">
          {navLinks.map((link) => {
            const Icon = link.icon
            return (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    // Mobile chip style (<768px)
                    'relative flex min-h-[38px] shrink-0 snap-start items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors md:min-h-0 md:flex-col md:justify-center md:gap-0 md:rounded-none md:border-transparent md:bg-transparent md:px-0 md:py-2 md:text-[13px]',
                    isActive
                      ? 'border-primary bg-primary text-primary-foreground font-semibold md:bg-transparent md:text-primary'
                      : 'border-border bg-bg text-text-muted hover:text-primary md:bg-transparent'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <motion.span
                      initial={false}
                      animate={{
                        height: compact ? 0 : 20,
                        opacity: compact ? 0 : 1,
                        marginBottom: compact ? 0 : 4,
                      }}
                      transition={{ duration: reduceMotion ? 0 : 0.2 }}
                      className="hidden items-center justify-center overflow-hidden md:flex"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                    <Icon className="h-3.5 w-3.5 shrink-0 md:hidden" aria-hidden="true" />
                    <span className="whitespace-nowrap">{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                          duration: reduceMotion ? 0 : undefined,
                        }}
                        className="absolute right-0 bottom-0 left-0 hidden h-0.5 rounded-full bg-primary md:block"
                      />
                    )}
                  </>
                )}
              </NavLink>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
