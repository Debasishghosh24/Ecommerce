import { useState } from 'react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button, CarouselArrows, ProductCard } from '@/components/ui'
import type { MappedProduct } from '@/services/productService'

interface ProductCarouselSectionProps {
  title: string
  subtitle: string
  products: MappedProduct[]
  isLoading: boolean
  isError?: boolean
  onRetry?: () => void
  viewAllTo?: string
}

export function ProductCarouselSection({
  title,
  subtitle,
  products,
  isLoading,
  isError = false,
  onRetry,
  viewAllTo = '/shop',
}: ProductCarouselSectionProps) {
  const [offset, setOffset] = useState(0)
  const count = products.length

  const handlePrev = () => {
    if (count > 0) setOffset((prev) => (prev - 1 + count) % count)
  }

  const handleNext = () => {
    if (count > 0) setOffset((prev) => (prev + 1) % count)
  }

  const visibleProducts =
    count > 0
      ? [...products.slice(offset), ...products.slice(0, offset)].slice(0, 5)
      : []

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title={title}
        subtitle={subtitle}
        viewAllTo={viewAllTo}
        rightSlot={<CarouselArrows onPrev={handlePrev} onNext={handleNext} />}
      />

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-5">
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
            Unable to load {title.toLowerCase()} right now.
          </p>
          {onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry}>
              Try again
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-5">
          {visibleProducts.map((product) => (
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
