import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductCard } from '@/components/ui'
import { useMobilesByBudget } from '@/features/mobiles/hooks/useMobiles'
import { getMobileDiscountPercent } from '@/features/mobiles/types/mobiles.types'
import type { BudgetTier } from '@/features/mobiles/types/mobiles.types'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatCurrency'

const BUDGET_TABS: Array<{ id: BudgetTier; label: string; range: string }> = [
  { id: 'budget', label: 'Budget', range: 'Under ₹15,000' },
  { id: 'midrange', label: 'Mid-range', range: '₹15,000 – ₹35,000' },
  { id: 'premium', label: 'Premium', range: 'Above ₹35,000' },
]

export function ShopByBudget() {
  const [activeTier, setActiveTier] = useState<BudgetTier>('budget')
  const { data: phones = [], isLoading } = useMobilesByBudget(activeTier)
  const reduceMotion = useReducedMotion()

  const visiblePhones = phones.slice(0, 8)

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title="Shop by Budget"
        subtitle="Curated smartphones matched to your price range"
        viewAllTo="/shop?category=mobiles"
        viewAllLabel="View all"
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {BUDGET_TABS.map((tab) => {
          const isActive = activeTier === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTier(tab.id)}
              className={cn(
                'relative cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors sm:text-sm',
                isActive
                  ? 'text-primary-foreground'
                  : 'bg-surface text-text-muted shadow-card hover:text-text'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="mobiles-budget-tab"
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 32,
                    duration: reduceMotion ? 0 : undefined,
                  }}
                  className="absolute inset-0 rounded-full bg-primary"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <span>{tab.label}</span>
                <span className="text-[11px] opacity-80">({tab.range})</span>
              </span>
            </button>
          )
        })}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-xl bg-surface p-4 shadow-card" />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTier}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5"
          >
            {visiblePhones.map((phone) => {
              const discount = getMobileDiscountPercent(phone.mrp, phone.price)
              return (
                <ProductCard
                  key={phone.id}
                  id={phone.id}
                  slug={phone.slug}
                  name={`${phone.model} (${phone.ram} | ${phone.storage})`}
                  category={`${phone.battery} • ${phone.display}`}
                  brand={phone.brand}
                  price={phone.price}
                  originalPrice={phone.mrp}
                  discountBadge={discount > 0 ? `${discount}% OFF` : undefined}
                  savingsText={
                    phone.mrp > phone.price
                      ? `You save ${formatCurrency(phone.mrp - phone.price)}`
                      : undefined
                  }
                  rating={phone.rating}
                  reviewCount={phone.reviewCount}
                  image={phone.images[0]}
                />
              )
            })}
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  )
}
