import { useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ALL_DEPARTMENTS,
  PRICE_MAX_LIMIT,
  PRICE_MIN_LIMIT,
} from '@/features/home/hooks/useTopDeals'
import type {
  DealDepartment,
  TopDealsFilterState,
} from '@/features/home/types/topDeals.types'
import { cn } from '@/utils/cn'

export interface TopDealsFiltersProps {
  filters: TopDealsFilterState
  departmentCounts: Map<DealDepartment, number>
  availableBrands: Array<{ name: string; count: number }>
  onToggleDepartment: (dept: DealDepartment) => void
  onToggleBrand: (brand: string) => void
  onPriceRangeChange: (min: number, max: number) => void
  onDiscountChange: (discount: number) => void
  onReset: () => void
}

const DISCOUNT_OPTIONS = [
  { value: 10, label: '10% & above' },
  { value: 25, label: '25% & above' },
  { value: 40, label: '40% & above' },
  { value: 50, label: '50% & above' },
  { value: 60, label: '60% & above' },
]

const QUICK_PRICE_RANGES = [
  { label: 'Under ₹2,000', min: 0, max: 2000 },
  { label: '₹2,000 – ₹10,000', min: 2000, max: 10000 },
  { label: '₹10,000 – ₹35,000', min: 10000, max: 35000 },
  { label: '₹35,000+', min: 35000, max: PRICE_MAX_LIMIT },
]

function FilterAccordion({
  title,
  defaultOpen = true,
  children,
}: {
  title: string
  defaultOpen?: boolean
  children: ReactNode
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const reduceMotion = useReducedMotion()

  return (
    <div className="border-b border-border py-3.5 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between text-left text-xs font-bold uppercase tracking-wider text-text"
      >
        <span>{title}</span>
        <svg
          className={cn(
            'h-4 w-4 text-text-muted transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="pt-3"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function TopDealsFilters({
  filters,
  departmentCounts,
  availableBrands,
  onToggleDepartment,
  onToggleBrand,
  onPriceRangeChange,
  onDiscountChange,
  onReset,
}: TopDealsFiltersProps) {
  const [brandQuery, setBrandQuery] = useState('')
  const [showAllBrands, setShowAllBrands] = useState(false)

  const filteredBrands = availableBrands.filter((b) =>
    b.name.toLowerCase().includes(brandQuery.trim().toLowerCase())
  )
  const visibleBrands = showAllBrands ? filteredBrands : filteredBrands.slice(0, 6)

  return (
    <div className="rounded-xl bg-surface p-4 shadow-card">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <h3 className="text-sm font-bold text-text">Filters</h3>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer text-xs font-semibold text-primary hover:underline"
        >
          Reset
        </button>
      </div>

      <FilterAccordion title="Department">
        <ul className="space-y-2">
          {ALL_DEPARTMENTS.map((dept) => {
            const count = departmentCounts.get(dept) ?? 0
            const checked = filters.departments.includes(dept)
            return (
              <li key={dept}>
                <label className="flex cursor-pointer items-center justify-between gap-2 text-xs text-text">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleDepartment(dept)}
                      className="h-3.5 w-3.5 rounded border-border accent-primary"
                    />
                    <span className={checked ? 'font-semibold text-primary' : ''}>
                      {dept}
                    </span>
                  </span>
                  <span className="text-[11px] text-text-muted">({count})</span>
                </label>
              </li>
            )
          })}
        </ul>
      </FilterAccordion>

      <FilterAccordion title="Brands">
        <div className="space-y-2.5">
          <input
            type="search"
            value={brandQuery}
            onChange={(e) => setBrandQuery(e.target.value)}
            placeholder="Search brands..."
            aria-label="Search brands"
            className="h-8 w-full rounded-md border border-border bg-surface-muted/60 px-2.5 text-xs text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
          />

          <ul className="space-y-2">
            {visibleBrands.map((brand) => {
              const checked = filters.brands.includes(brand.name)
              return (
                <li key={brand.name}>
                  <label className="flex cursor-pointer items-center justify-between gap-2 text-xs text-text">
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleBrand(brand.name)}
                        className="h-3.5 w-3.5 rounded border-border accent-primary"
                      />
                      <span className={checked ? 'font-semibold text-primary' : ''}>
                        {brand.name}
                      </span>
                    </span>
                    <span className="text-[11px] text-text-muted">({brand.count})</span>
                  </label>
                </li>
              )
            })}
          </ul>

          {filteredBrands.length > 6 && (
            <button
              type="button"
              onClick={() => setShowAllBrands((prev) => !prev)}
              className="cursor-pointer text-xs font-semibold text-primary hover:underline"
            >
              {showAllBrands ? 'Show less' : `Show more (${filteredBrands.length - 6})`}
            </button>
          )}
        </div>
      </FilterAccordion>

      <FilterAccordion title="Price (₹)">
        <div className="space-y-3">
          <div className="space-y-2">
            <input
              type="range"
              min={PRICE_MIN_LIMIT}
              max={PRICE_MAX_LIMIT}
              step={500}
              value={filters.minPrice}
              aria-label="Minimum price"
              onChange={(e) => {
                const val = Math.min(Number(e.target.value), filters.maxPrice - 500)
                onPriceRangeChange(val, filters.maxPrice)
              }}
              className="w-full accent-primary"
            />
            <input
              type="range"
              min={PRICE_MIN_LIMIT}
              max={PRICE_MAX_LIMIT}
              step={500}
              value={filters.maxPrice}
              aria-label="Maximum price"
              onChange={(e) => {
                const val = Math.max(Number(e.target.value), filters.minPrice + 500)
                onPriceRangeChange(filters.minPrice, val)
              }}
              className="w-full accent-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <label className="text-[11px] text-text-muted">
              Min ₹
              <input
                type="number"
                min={PRICE_MIN_LIMIT}
                max={filters.maxPrice}
                value={filters.minPrice}
                onChange={(e) =>
                  onPriceRangeChange(
                    Math.max(0, Math.min(Number(e.target.value) || 0, filters.maxPrice)),
                    filters.maxPrice
                  )
                }
                className="mt-1 h-8 w-full rounded-md border border-border bg-surface px-2 text-xs text-text"
              />
            </label>
            <label className="text-[11px] text-text-muted">
              Max ₹
              <input
                type="number"
                min={filters.minPrice}
                max={PRICE_MAX_LIMIT}
                value={filters.maxPrice}
                onChange={(e) =>
                  onPriceRangeChange(
                    filters.minPrice,
                    Math.min(
                      PRICE_MAX_LIMIT,
                      Math.max(Number(e.target.value) || PRICE_MAX_LIMIT, filters.minPrice)
                    )
                  )
                }
                className="mt-1 h-8 w-full rounded-md border border-border bg-surface px-2 text-xs text-text"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_PRICE_RANGES.map((range) => {
              const active =
                filters.minPrice === range.min && filters.maxPrice === range.max
              return (
                <button
                  key={range.label}
                  type="button"
                  onClick={() => onPriceRangeChange(range.min, range.max)}
                  className={cn(
                    'cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors',
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-surface-muted text-text-muted hover:text-text'
                  )}
                >
                  {range.label}
                </button>
              )
            })}
          </div>
        </div>
      </FilterAccordion>

      <FilterAccordion title="Discount">
        <ul className="space-y-2">
          {DISCOUNT_OPTIONS.map((opt) => {
            const active = filters.minDiscount === opt.value
            return (
              <li key={opt.value}>
                <label className="flex cursor-pointer items-center gap-2 text-xs text-text">
                  <input
                    type="radio"
                    name="top-deals-discount"
                    checked={active}
                    onChange={() => onDiscountChange(opt.value)}
                    className="h-3.5 w-3.5 accent-primary"
                  />
                  <span className={active ? 'font-semibold text-primary' : ''}>
                    {opt.label}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </FilterAccordion>
    </div>
  )
}
