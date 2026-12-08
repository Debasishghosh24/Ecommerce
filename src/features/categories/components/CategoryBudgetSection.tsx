import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductCard } from '@/components/ui'
import {
  getCategoryDiscountPercent,
  matchesBudgetRange,
  type CategoryBudgetRange,
  type CategoryBudgetTierId,
  type CategoryProduct,
} from '../types/category.types'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatCurrency'

interface CategoryBudgetSectionProps {
  slug: string
  title: string
  subtitle: string
  viewAllTo: string
  budgetRanges: [CategoryBudgetRange, CategoryBudgetRange, CategoryBudgetRange]
  products: CategoryProduct[]
}

export function CategoryBudgetSection({
  slug,
  title,
  subtitle,
  viewAllTo,
  budgetRanges,
  products,
}: CategoryBudgetSectionProps) {
  const [activeTier, setActiveTier] = useState<CategoryBudgetTierId>('budget')
  const reduceMotion = useReducedMotion()

  const activeRange =
    budgetRanges.find((r) => r.id === activeTier) ?? budgetRanges[0]

  const visibleProducts = products
    .filter(
      (p) =>
        p.status === 'available' &&
        !p.isFeatured &&
        matchesBudgetRange(p.price, activeRange)
    )
    .slice(0, 8)

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title={title}
        subtitle={subtitle}
        viewAllTo={viewAllTo}
        viewAllLabel="View all"
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {budgetRanges.map((tab) => {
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
                  layoutId={`${slug}-budget-tab`}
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

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTier}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5"
        >
          {visibleProducts.map((product) => {
            const discount = getCategoryDiscountPercent(product.mrp, product.price)
            return (
              <ProductCard
                key={product.id}
                id={product.id}
                slug={product.slug}
                name={product.name}
                category={product.subType}
                brand={product.brand}
                price={product.price}
                originalPrice={product.mrp}
                discountBadge={discount > 0 ? `${discount}% OFF` : undefined}
                savingsText={
                  product.mrp > product.price
                    ? `You save ${formatCurrency(product.mrp - product.price)}`
                    : undefined
                }
                rating={product.rating}
                reviewCount={product.reviewCount}
                image={product.images[0]}
                secondImage={product.images[1]}
              />
            )
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
