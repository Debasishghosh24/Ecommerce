import { useSearchParams } from 'react-router'
import { ProductCard } from '@/components/ui'
import {
  ESSENTIALS_CATALOG,
  ESSENTIAL_CATEGORIES,
  type EssentialCategory,
} from '@/features/home/api/essentials.mock'
import { cn } from '@/utils/cn'

const TABS = ['All', ...ESSENTIAL_CATEGORIES] as const

export default function EssentialsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategory = searchParams.get('category') ?? 'All'
  const activeTab = TABS.includes(rawCategory as (typeof TABS)[number])
    ? rawCategory
    : 'All'

  const filtered =
    activeTab === 'All'
      ? ESSENTIALS_CATALOG
      : ESSENTIALS_CATALOG.filter(
          (item) => item.category === (activeTab as EssentialCategory)
        )

  const handleSelectTab = (tab: string) => {
    const next = new URLSearchParams(searchParams)
    if (tab === 'All') {
      next.delete('category')
    } else {
      next.set('category', tab)
    }
    setSearchParams(next, { replace: true })
  }

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            MegaMart Groceries & Home
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-text sm:text-3xl">
            {activeTab === 'All' ? 'All Everyday Essentials' : activeTab}
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Showing {filtered.length} products
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleSelectTab(tab)}
              className={cn(
                'cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors',
                activeTab === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-surface text-text-muted hover:border-primary hover:text-primary'
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            slug={product.slug}
            name={product.name}
            brand={product.brand}
            packSize={product.packSize}
            category={product.category}
            price={product.price}
            originalPrice={product.mrp}
            rating={product.rating}
            reviewCount={product.reviewCount}
            image={product.image}
            imageFit="contain"
          />
        ))}
      </div>
    </div>
  )
}
