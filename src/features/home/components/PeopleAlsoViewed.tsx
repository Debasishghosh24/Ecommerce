import { SectionHeading } from '@/components/common/SectionHeading'
import { Button, ProductCard } from '@/components/ui'
import { useProducts } from '@/features/products/hooks/useProducts'

export function PeopleAlsoViewed() {
  const { data: products = [], isLoading, isError, refetch } = useProducts(60, 0)
  const alsoViewed = products.slice(10, 20)

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title="People Also Viewed"
        subtitle="Popular picks shoppers are checking out across MegaMart"
        viewAllTo="/shop"
      />

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, idx) => (
            <div
              key={idx}
              className="mx-auto h-72 w-full animate-pulse rounded-[14px] bg-surface shadow-card lg:max-w-[230px]"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-8 text-center shadow-card">
          <p className="text-sm text-text-muted">
            Unable to load recommendations right now.
          </p>
          <Button variant="outline" size="sm" onClick={() => void refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {alsoViewed.map((product) => (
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
    </section>
  )
}
