import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button, ProductCard } from '@/components/ui'
import { useMobileBrands, useMobiles } from '@/features/mobiles/hooks/useMobiles'
import { getMobileDiscountPercent } from '@/features/mobiles/types/mobiles.types'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatCurrency'

export function BrandGrid() {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const { data: brands = [], isLoading: brandsLoading } = useMobileBrands()
  const { data: allMobiles = [] } = useMobiles()
  const reduceMotion = useReducedMotion()

  const brandPhones = selectedBrand
    ? allMobiles.filter(
      (m) =>
        m.status === 'available' &&
        m.brand.toLowerCase() === selectedBrand.toLowerCase()
    )
    : []

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title="Shop by Brand"
        subtitle="Tap a brand to explore its latest smartphones"
        rightSlot={
          selectedBrand ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedBrand(null)}
            >
              Clear: {selectedBrand} ×
            </Button>
          ) : undefined
        }
      />

      {brandsLoading ? (
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-surface-muted" />
          ))}
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar lg:grid lg:grid-cols-6 lg:overflow-visible">
          {brands.map((brand) => {
            const isSelected = selectedBrand === brand.name
            return (
              <button
                key={brand.slug}
                type="button"
                onClick={() =>
                  setSelectedBrand((prev) => (prev === brand.name ? null : brand.name))
                }
                className={cn(
                  'group flex w-28 shrink-0 cursor-pointer flex-col items-center rounded-2xl bg-surface p-3 text-center shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover lg:w-auto',
                  isSelected && 'ring-2 ring-primary'
                )}
              >
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#EAF2F0] p-1">
                  <img
                    src={brand.image}
                    alt={brand.name}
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
                  {brand.name}
                </span>
              </button>
            )
          })}
        </div>
      )}

      <AnimatePresence>
        {selectedBrand && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-6 rounded-2xl bg-surface p-5 shadow-card"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-text">
                {selectedBrand} Smartphones ({brandPhones.length})
              </h3>
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                className="cursor-pointer text-xs font-semibold text-primary hover:underline"
              >
                Close
              </button>
            </div>

            {brandPhones.length === 0 ? (
              <p className="text-xs text-text-muted">
                No in-stock phones found for {selectedBrand}.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
                {brandPhones.map((phone) => {
                  const discount = getMobileDiscountPercent(phone.mrp, phone.price)
                  return (
                    <ProductCard
                      key={phone.id}
                      id={phone.id}
                      slug={phone.slug}
                      name={`${phone.model} (${phone.ram} | ${phone.storage})`}
                      category={phone.display}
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
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
