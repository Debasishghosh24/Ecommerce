import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button, ProductCard } from '@/components/ui'
import { useCategoryApiProducts } from '@/features/products/hooks/useProducts'
import { cn } from '@/utils/cn'

const TABS = [
  { label: 'All', slugs: ['groceries', 'kitchen-accessories'] },
  { label: 'Groceries', slugs: ['groceries'] },
  { label: 'Home & Kitchen', slugs: ['kitchen-accessories', 'home-decoration'] },
] as const

export function EverydayEssentials() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]['label']>('All')
  const reduceMotion = useReducedMotion()

  const activeConfig = TABS.find((t) => t.label === activeTab) ?? TABS[0]
  const { data, isLoading, isError, refetch } = useCategoryApiProducts(
    [...activeConfig.slugs],
    'relevance',
    10,
    0
  )

  const items = data?.products ?? []

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        align="center"
        title="Everyday Essentials"
        subtitle="Groceries, kitchenware, and home staples powered by live catalog"
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveTab(tab.label)}
              className={cn(
                'cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors',
                activeTab === tab.label
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-surface text-text-muted hover:border-primary hover:text-primary'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to={activeTab === 'Home & Kitchen' ? '/category/home-living' : '/category/groceries'}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary"
        >
          <span>View all</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-5">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div
              key={idx}
              className="mx-auto h-72 w-full animate-pulse rounded-[14px] bg-surface shadow-card lg:max-w-[230px]"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-8 text-center shadow-card">
          <p className="text-sm text-text-muted">Unable to load essentials right now.</p>
          <Button variant="outline" size="sm" onClick={() => void refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-5"
          >
            {items.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                slug={product.slug}
                name={product.name}
                brand={product.brand}
                category={product.category}
                price={product.price}
                originalPrice={product.originalPrice}
                discountBadge={product.discountBadge}
                rating={product.rating}
                reviewCount={product.reviewCount}
                image={product.image}
                secondImage={product.secondImage}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  )
}
