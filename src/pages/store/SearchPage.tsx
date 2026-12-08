import { Search, X } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { Button, ProductCard } from '@/components/ui'
import { useSearchApiProducts } from '@/features/products/hooks/useProducts'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const q = searchParams.get('q') ?? ''
  const { data, isLoading, isError, refetch } = useSearchApiProducts(q, 30)
  const products = data?.products ?? []

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-6 pb-16 md:px-6 md:py-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Search Results
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="font-display text-[clamp(1.375rem,4vw,1.875rem)] font-bold text-text wrap-anywhere">
            {q ? `Results for “${q}”` : 'Search MegaMart'}
          </h1>
          {q && (
            <button
              type="button"
              onClick={() => navigate('/shop')}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text hover:border-primary hover:text-primary"
            >
              <span>“{q}”</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        {!isLoading && q && (
          <p className="mt-1 text-sm text-text-muted">
            {products.length} {products.length === 1 ? 'product' : 'products'} found
          </p>
        )}
      </div>

      {!q.trim() ? (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-card">
          <Search className="mx-auto h-8 w-8 text-text-muted" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-text">
            Type a product name, brand, or category in the search bar above.
          </p>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-5">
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
            Unable to search products right now.
          </p>
          <Button variant="outline" size="sm" onClick={() => void refetch()}>
            Try again
          </Button>
        </div>
      ) : products.length === 0 ? (
        <div className="space-y-3 rounded-2xl border border-border bg-surface p-10 text-center shadow-card">
          <p className="text-sm font-medium text-text">
            No products matched &ldquo;{q}&rdquo;.
          </p>
          <p className="text-xs text-text-muted">
            Try searching for &ldquo;phone&rdquo;, &ldquo;laptop&rdquo;, &ldquo;watch&rdquo;, or &ldquo;serum&rdquo;.
          </p>
          <Link to="/shop">
            <Button variant="primary" size="sm" className="mt-2 rounded-full">
              Browse All Products
            </Button>
          </Link>
        </div>
      ) : (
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
      )}
    </div>
  )
}
