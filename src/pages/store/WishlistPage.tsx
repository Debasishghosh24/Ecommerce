import { Heart } from 'lucide-react'
import { Link } from 'react-router'
import { Button, ProductCard } from '@/components/ui'
import { AccountLayout } from '@/features/account/components/AccountLayout'
import { useWishlistStore } from '@/store/wishlistStore'

export default function WishlistPage() {
  const savedItems = useWishlistStore((state) => state.items)
  const clearWishlist = useWishlistStore((state) => state.clearWishlist)

  return (
    <AccountLayout>
      <section className="space-y-6 rounded-2xl border border-border/80 bg-surface p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-lg font-bold text-text sm:text-xl">
              My Wishlist ({savedItems.length})
            </h1>
            <p className="text-xs text-text-muted">
              Products you saved across MegaMart
            </p>
          </div>

          {savedItems.length > 0 && (
            <Button variant="outline" size="sm" onClick={clearWishlist}>
              Clear Wishlist
            </Button>
          )}
        </div>

        {savedItems.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface-muted/40 p-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Heart className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-text">Your wishlist is empty</p>
            <p className="max-w-sm text-xs text-text-muted">
              Tap the heart icon on any product to save it here for quick access later.
            </p>
            <Link to="/shop">
              <Button variant="primary" size="sm" className="mt-1 rounded-full">
                Explore Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-5">
            {savedItems.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                slug={product.slug}
                name={product.name}
                brand={product.brand}
                category={product.category}
                price={product.price}
                originalPrice={product.originalPrice}
                rating={product.rating}
                image={product.image}
              />
            ))}
          </div>
        )}
      </section>
    </AccountLayout>
  )
}
