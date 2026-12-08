import SneakerProductHero, { type SneakerVariant } from '@/components/ui/sneaker-product-hero'
import { useCartStore } from '@/store/cartStore'

const VARIANTS: SneakerVariant[] = [
  {
    name: 'Crimson',
    swatch: '#dc2626',
    tint: '#ef4444',
    src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Cloud',
    swatch: '#e5e7eb',
    tint: '#94a3b8',
    src: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80',
    soldOut: ['36'],
  },
  {
    name: 'Cobalt',
    swatch: '#0b4f4a',
    tint: '#14746d',
    src: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
  },
]

export function SneakerProductHeroDemo() {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <SneakerProductHero
      variants={VARIANTS}
      eyebrow="Flagship Running Shoe"
      title="Kestrel Vapor Pace 3"
      currency="₹"
      price={8999}
      sizes={[
        { label: '7', price: 8499, rating: 4.4, reviews: 86, stock: 12 },
        { label: '8', price: 8999, rating: 4.7, reviews: 142, stock: 3 },
        { label: '9', soldOut: true },
        { label: '10', price: 9499, rating: 4.8, reviews: 59, stock: 8 },
      ]}
      onAddToCart={({ variant, size, price }) =>
        addItem({
          productId: `sneaker-${variant.name.toLowerCase()}-${size}`,
          name: `Kestrel Vapor Pace 3 (${variant.name}, Size ${size})`,
          price,
          image: variant.src,
        })
      }
    />
  )
}
