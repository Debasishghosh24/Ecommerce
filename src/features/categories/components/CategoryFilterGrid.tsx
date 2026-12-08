import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button, ProductCard } from '@/components/ui'
import {
  getCategoryDiscountPercent,
  type CategoryFilterItem,
  type CategoryProduct,
} from '../types/category.types'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatCurrency'

interface CategoryFilterGridProps {
  title: string
  subtitle: string
  filterItems: CategoryFilterItem[]
  filterByField: 'brand' | 'subType'
  products: CategoryProduct[]
}

export function CategoryFilterGrid({
  title,
  subtitle,
  filterItems,
  filterByField,
  products,
}: CategoryFilterGridProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const reduceMotion = useReducedMotion()

  const filteredProducts = selected
    ? products.filter(
        (p) =>
          p.status === 'available' &&
          p[filterByField].toLowerCase() === selected.toLowerCase()
      )
    : []

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title={title}
        subtitle={subtitle}
        rightSlot={
          selected ? (
            <Button variant="outline" size="sm" onClick={() => setSelected(null)}>
              Clear: {selected} ×
            </Button>
          ) : undefined
        }
      />

      <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar lg:grid lg:grid-cols-6 lg:overflow-visible">
        {filterItems.map((item) => {
          const isSelected = selected === item.name
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() =>
                setSelected((prev) => (prev === item.name ? null : item.name))
              }
              className={cn(
                'group flex w-28 shrink-0 cursor-pointer flex-col items-center rounded-2xl bg-surface p-3 text-center shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover lg:w-auto',
                isSelected && 'ring-2 ring-primary'
              )}
            >
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#EAF2F0] p-1">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span
                className={cn(
                  'mt-2 text-xs font-semibold',
                  isSelected ? 'text-primary' : 'text-text group-hover:text-primary'
                )}
              >
                {item.name}
              </span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-8 space-y-4 rounded-2xl border border-border bg-surface-muted/40 p-4 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-text">
                {selected} ({filteredProducts.length})
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer text-xs font-semibold text-primary hover:underline"
              >
                Close ×
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <p className="py-6 text-center text-sm text-text-muted">
                All upcoming {selected} launches are showcased below.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
                {filteredProducts.map((product) => {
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
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
