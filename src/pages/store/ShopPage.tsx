import { Link } from 'react-router'
import { Button, Card, Loader } from '@/components/ui'
import { useProducts } from '@/features/products/hooks/useProducts'
import { formatCurrency } from '@/utils/formatCurrency'

export default function ShopPage() {
  const { data: products = [], isLoading } = useProducts()

  if (isLoading) {
    return <Loader label="Loading catalog..." />
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">Shop</h1>
        <p className="text-sm text-text-muted">Mock catalog powered by TanStack Query.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <Card key={product.id} padding="sm" interactive className="flex flex-col gap-3">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full rounded-md object-cover"
            />
            <div className="flex-1 space-y-1">
              <p className="text-xs text-text-muted">{product.category}</p>
              <h2 className="text-sm font-medium">{product.name}</h2>
              <p className="text-sm font-semibold text-accent">
                {formatCurrency(product.price)}
              </p>
            </div>
            <Link to={`/products/${product.slug}`}>
              <Button variant="outline" size="sm" fullWidth>
                View Details
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  )
}
