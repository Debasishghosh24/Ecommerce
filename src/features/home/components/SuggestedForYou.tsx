import { ProductCarouselSection } from '@/features/home/components/ProductCarouselSection'
import { useProducts } from '@/features/products/hooks/useProducts'

export function SuggestedForYou() {
  const { data: products = [], isLoading, isError, refetch } = useProducts(60, 0)
  const suggested = products.slice(0, 10)

  return (
    <ProductCarouselSection
      title="Suggested For You"
      subtitle="Handpicked across smartphones, beauty, home, and everyday essentials"
      products={suggested}
      isLoading={isLoading}
      isError={isError}
      onRetry={() => void refetch()}
    />
  )
}
