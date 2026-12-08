import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button, ProductCard } from '@/components/ui'
import { TopDealsBottomSheet } from '@/features/home/components/TopDealsBottomSheet'
import { TopDealsFilters } from '@/features/home/components/TopDealsFilters'
import {
  DEFAULT_MIN_DISCOUNT,
  PRICE_MAX_LIMIT,
  PRICE_MIN_LIMIT,
  useTopDeals,
} from '@/features/home/hooks/useTopDeals'
import { getDiscountPercent } from '@/features/home/types/topDeals.types'
import type { DealSortOption } from '@/features/home/types/topDeals.types'
import { useUIStore } from '@/store/uiStore'
import { formatCurrency } from '@/utils/formatCurrency'

const PAGE_SIZE = 12

function DealsSkeletonGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          className="h-80 animate-pulse rounded-xl bg-surface p-3.5 shadow-card"
        >
          <div className="mb-3 aspect-square w-full rounded-lg bg-surface-muted" />
          <div className="h-3 w-1/3 rounded bg-surface-muted" />
          <div className="mt-2 h-4 w-5/6 rounded bg-surface-muted" />
          <div className="mt-4 h-8 w-full rounded bg-surface-muted" />
        </div>
      ))}
    </div>
  )
}

export function TopDeals() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const setFilterSheetOpen = useUIStore((state) => state.setDealsFilterSheetOpen)
  const reduceMotion = useReducedMotion()

  const {
    filters,
    deals,
    isLoading,
    departmentCounts,
    availableBrands,
    toggleDepartment,
    toggleBrand,
    setPriceRange,
    setMinDiscount,
    setSort,
    resetFilters,
  } = useTopDeals()

  const visibleDeals = deals.slice(0, visibleCount)
  const hasMore = visibleCount < deals.length

  const chips: Array<{ id: string; label: string; onRemove: () => void }> = [
    ...filters.departments.map((dept) => ({
      id: `dept-${dept}`,
      label: dept,
      onRemove: () => toggleDepartment(dept),
    })),
    ...filters.brands.map((brand) => ({
      id: `brand-${brand}`,
      label: brand,
      onRemove: () => toggleBrand(brand),
    })),
  ]

  if (filters.minPrice > PRICE_MIN_LIMIT || filters.maxPrice < PRICE_MAX_LIMIT) {
    chips.push({
      id: 'price-range',
      label: `${formatCurrency(filters.minPrice)} – ${formatCurrency(filters.maxPrice)}`,
      onRemove: () => setPriceRange(PRICE_MIN_LIMIT, PRICE_MAX_LIMIT),
    })
  }

  if (filters.minDiscount !== DEFAULT_MIN_DISCOUNT) {
    chips.push({
      id: 'min-discount',
      label: `${filters.minDiscount}%+ OFF`,
      onRemove: () => setMinDiscount(DEFAULT_MIN_DISCOUNT),
    })
  }

  const filterProps = {
    filters,
    departmentCounts,
    availableBrands,
    onToggleDepartment: toggleDepartment,
    onToggleBrand: toggleBrand,
    onPriceRangeChange: setPriceRange,
    onDiscountChange: setMinDiscount,
    onReset: resetFilters,
  }

  return (
    <section id="top-deals" className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <div className="flex items-start gap-6">
        <aside className="sticky top-16 hidden w-[260px] shrink-0 lg:block">
          <TopDealsFilters {...filterProps} />
        </aside>

        <div className="min-w-0 flex-1 space-y-5">
          <div className="rounded-xl bg-surface p-4 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent" />
                  <h2 className="font-display text-xl font-bold tracking-tight text-text sm:text-2xl">
                    Top Deals
                  </h2>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    {deals.length} deals
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-text-muted">
                  Minimum {filters.minDiscount}% off across all departments
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFilterSheetOpen(true)}
                  className="lg:hidden"
                >
                  Filter &amp; Sort
                </Button>

                <label className="flex items-center gap-2 text-xs text-text-muted">
                  <span className="hidden sm:inline">Sort:</span>
                  <select
                    value={filters.sort}
                    onChange={(e) => setSort(e.target.value as DealSortOption)}
                    aria-label="Sort deals"
                    className="h-8 rounded-md border border-border bg-surface px-2.5 text-xs font-semibold text-text focus:border-primary focus:outline-none"
                  >
                    <option value="discount">Biggest discount</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Customer Rating</option>
                  </select>
                </label>
              </div>
            </div>

            {chips.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
                <AnimatePresence initial={false}>
                  {chips.map((chip) => (
                    <motion.button
                      key={chip.id}
                      type="button"
                      layout={!reduceMotion}
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.18 }}
                      onClick={chip.onRemove}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <span>{chip.label}</span>
                      <span aria-hidden="true">×</span>
                    </motion.button>
                  ))}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="cursor-pointer text-xs font-semibold text-text-muted underline hover:text-primary"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          {isLoading ? (
            <DealsSkeletonGrid />
          ) : deals.length === 0 ? (
            <div className="rounded-xl bg-surface p-10 text-center shadow-card">
              <p className="text-base font-bold text-text">No deals match your filters</p>
              <p className="mt-1 text-xs text-text-muted">
                Try lowering the minimum discount or clearing your selected brands and price range.
              </p>
              <div className="mt-4">
                <Button variant="primary" size="sm" onClick={resetFilters}>
                  Reset filters
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
                {visibleDeals.map((deal) => {
                  const discountPercent = getDiscountPercent(deal.mrp, deal.price)
                  const savings = deal.mrp - deal.price
                  return (
                    <motion.div
                      key={deal.id}
                      layout={!reduceMotion}
                      transition={{ duration: 0.22 }}
                    >
                      <ProductCard
                        id={deal.id}
                        slug={deal.slug}
                        name={deal.name}
                        category={deal.department}
                        brand={deal.brand}
                        price={deal.price}
                        originalPrice={deal.mrp}
                        discountBadge={`${discountPercent}% OFF`}
                        savingsText={`You save ${formatCurrency(savings)}`}
                        deliveryText={deal.deliveryText}
                        rating={deal.rating}
                        reviewCount={deal.reviewCount}
                        image={deal.image}
                        secondImage={deal.secondImage}
                      />
                    </motion.div>
                  )
                })}
              </div>

              {hasMore && (
                <div className="flex justify-center pt-2">
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  >
                    Load more deals ({deals.length - visibleCount} remaining)
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <TopDealsBottomSheet {...filterProps} />
    </section>
  )
}
