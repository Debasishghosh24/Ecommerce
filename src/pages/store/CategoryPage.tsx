import { useState } from 'react'
import { ArrowUpDown, Check, ChevronRight, PackageOpen, SlidersHorizontal, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, useParams } from 'react-router'
import { Button, ProductCard } from '@/components/ui'
import { getCategoryMapEntry } from '@/config/categoryMap'
import { CategoryHeroCarousel } from '@/features/categories/components/CategoryHeroCarousel'
import { CategoryUpcomingGrid } from '@/features/categories/components/CategoryUpcomingGrid'
import { getCategoryConfig } from '@/features/categories/config/registry'
import { useCategoryApiProducts } from '@/features/products/hooks/useProducts'
import { cn } from '@/utils/cn'
import NotFoundPage from './NotFoundPage'

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'rating'

const SORT_LABELS: Record<SortOption, string> = {
  relevance: 'Relevance',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  rating: 'Customer Rating',
}

export default function CategoryPage() {
  const { slug = '' } = useParams()
  const [sort, setSort] = useState<SortOption>('relevance')
  const [minRating, setMinRating] = useState<number>(0)
  const [discountOnly, setDiscountOnly] = useState(false)
  const [activeSheet, setActiveSheet] = useState<'sort' | 'filter' | null>(null)
  const [limit, setLimit] = useState(20)
  const reduceMotion = useReducedMotion()

  const mapEntry = getCategoryMapEntry(slug)
  const visualConfig = getCategoryConfig(slug)
  const apiSlugs = mapEntry?.apiSlugs ?? []

  const { data, isLoading, isError, refetch } = useCategoryApiProducts(
    apiSlugs,
    sort,
    limit,
    0
  )

  if (!mapEntry && !visualConfig) {
    return <NotFoundPage />
  }

  const title = mapEntry?.title ?? visualConfig?.title ?? 'Category'
  const subtitle =
    mapEntry?.subtitle ?? 'Explore top-rated products on MegaMart'
  const rawProducts = data?.products ?? []
  const products = rawProducts.filter((p) => {
    if (minRating > 0 && (p.rating ?? 0) < minRating) return false
    if (discountOnly && !(p.originalPrice && p.originalPrice > p.price)) return false
    return true
  })
  const total = data?.total ?? 0
  const hasMore = rawProducts.length < total
  const activeFilterCount = (minRating > 0 ? 1 : 0) + (discountOnly ? 1 : 0)

  return (
    <div key={slug} className="space-y-8 py-5 pb-16 md:space-y-10 md:py-6">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1360px] px-4 md:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-nowrap items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-text-muted no-scrollbar"
        >
          <Link to="/" className="shrink-0 transition-colors hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="shrink-0 font-medium text-text">{title}</span>
        </nav>
      </div>

      {/* Existing Hero Carousel if configured for this category */}
      {visualConfig && visualConfig.banners.length > 0 && (
        <CategoryHeroCarousel
          banners={visualConfig.banners}
          ariaLabel={`${title} launch highlights`}
        />
      )}

      {/* Mobile Sticky Sort & Filter Bar */}
      {apiSlugs.length > 0 && (
        <div className="sticky top-[54px] z-20 border-y border-border bg-surface/95 px-4 py-2 backdrop-blur-md md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setActiveSheet('sort')}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border bg-bg px-3 text-xs font-semibold text-text"
            >
              <ArrowUpDown className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Sort: {SORT_LABELS[sort].split(':')[0]}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSheet('filter')}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border bg-bg px-3 text-xs font-semibold text-text"
            >
              <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>
                Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Header + Sort Dropdown + Live DummyJSON Product Grid */}
      <section className="mx-auto max-w-[1360px] space-y-6 px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-[clamp(1.5rem,4vw,1.875rem)] font-bold text-text">
              {title}
            </h1>
            <p className="mt-1 text-sm text-text-muted">{subtitle}</p>
          </div>

          {apiSlugs.length > 0 && (
            <div className="hidden items-center gap-2 md:flex">
              <label
                htmlFor="category-sort"
                className="text-xs font-medium text-text-muted"
              >
                Sort by:
              </label>
              <select
                id="category-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="h-9 cursor-pointer rounded-xl border border-border bg-surface px-3 text-xs font-semibold text-text focus:border-primary focus:outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          )}
        </div>

        {/* Coming Soon Empty State (e.g. Toys) */}
        {apiSlugs.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-surface p-12 text-center shadow-card">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <PackageOpen className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-bold text-text">
              {title} — Coming Soon
            </h2>
            <p className="max-w-md text-xs leading-relaxed text-text-muted sm:text-sm">
              We are curating trusted brands for {title}. In the meantime, explore
              our live categories across Electronics, Mobiles, Fashion, and Home.
            </p>
            <Link to="/shop">
              <Button variant="primary" size="sm" className="mt-1 rounded-full px-6">
                Explore Store
              </Button>
            </Link>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div
                key={idx}
                className="mx-auto h-72 w-full animate-pulse rounded-[14px] bg-surface shadow-card lg:max-w-[230px]"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-10 text-center shadow-card">
            <p className="text-sm text-text-muted">
              Unable to load {title} products right now.
            </p>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              Try again
            </Button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-card">
            <p className="text-sm text-text-muted">
              No products found in {title}.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-5">
              {products.map((product) => (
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
            </div>

            {hasMore && (
              <div className="flex justify-center pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLimit((prev) => prev + 20)}
                  className="rounded-full px-8"
                >
                  Load more ({products.length} of {total})
                </Button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Upcoming section if configured */}
      {visualConfig && visualConfig.products.some((p) => p.status === 'upcoming') && (
        <CategoryUpcomingGrid
          title={visualConfig.upcomingTitle}
          subtitle={visualConfig.upcomingSubtitle}
          products={visualConfig.products}
        />
      )}

      {/* Mobile Sort & Filter Bottom Sheets */}
      <AnimatePresence>
        {activeSheet && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSheet(null)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.div
              initial={reduceMotion ? { opacity: 0 } : { y: '100%' }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-surface p-5 shadow-2xl safe-pb"
            >
              <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-border" />
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-text">
                  {activeSheet === 'sort' ? 'Sort By' : 'Filter Products'}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveSheet(null)}
                  aria-label="Close"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-text-muted hover:bg-surface-muted"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {activeSheet === 'sort' ? (
                <div className="space-y-1.5">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setSort(opt)
                        setActiveSheet(null)
                      }}
                      className={cn(
                        'flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 text-sm font-medium',
                        sort === opt
                          ? 'bg-primary/10 font-semibold text-primary'
                          : 'text-text hover:bg-surface-muted'
                      )}
                    >
                      <span>{SORT_LABELS[opt]}</span>
                      {sort === opt && <Check className="h-4 w-4 text-primary" />}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Minimum Rating
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[0, 3.5, 4, 4.5].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setMinRating(r)}
                          className={cn(
                            'min-h-[44px] rounded-full border px-4 text-xs font-semibold',
                            minRating === r
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-bg text-text'
                          )}
                        >
                          {r === 0 ? 'All Ratings' : `${r}★ & above`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
                      Offers
                    </p>
                    <button
                      type="button"
                      onClick={() => setDiscountOnly((v) => !v)}
                      className={cn(
                        'flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 text-sm font-medium',
                        discountOnly
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-bg text-text'
                      )}
                    >
                      <span>Discounted items only</span>
                      {discountOnly && <Check className="h-4 w-4 text-primary" />}
                    </button>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <Button
                      variant="outline"
                      size="md"
                      fullWidth
                      onClick={() => {
                        setMinRating(0)
                        setDiscountOnly(false)
                      }}
                    >
                      Reset
                    </Button>
                    <Button
                      variant="primary"
                      size="md"
                      fullWidth
                      onClick={() => setActiveSheet(null)}
                    >
                      Apply ({products.length})
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
