import { ProductCarouselSection } from '@/features/home/components/ProductCarouselSection'
import { useProducts } from '@/features/products/hooks/useProducts'

export function BestSellingProducts() {
  const { data: products = [], isLoading, isError, refetch } = useProducts(60, 0)
  const bestSellers = products.slice(20, 32)

  return (
    <ProductCarouselSection
      title="Best Selling Products"
      subtitle="Customer favorites restocked daily"
      products={bestSellers}
      isLoading={isLoading}
      isError={isError}
      onRetry={() => void refetch()}
    />
  )
}
