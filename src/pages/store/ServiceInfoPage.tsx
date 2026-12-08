import { ArrowLeft, CheckCircle2, ChevronRight, Heart } from 'lucide-react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { Button, Loader, ProductCard } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { TOPIC_PAGES } from '@/features/more/data/more.data'
import { useProducts } from '@/features/products/hooks/useProducts'
import { useWishlistStore } from '@/store/wishlistStore'
import NotFoundPage from './NotFoundPage'

export default function ServiceInfoPage() {
  const { topic = '' } = useParams()
  const location = useLocation()
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const wishlistIds = useWishlistStore((state) => state.ids)
  const { data: catalog = [] } = useProducts()

  const detail = TOPIC_PAGES[topic.toLowerCase()]

  if (!detail) {
    return <NotFoundPage />
  }

  if (detail.requiresAuth) {
    if (authLoading) {
      return <Loader fullScreen label="Checking account session..." />
    }
    if (!isAuthenticated) {
      return <Navigate to="/login" replace state={{ from: location }} />
    }
  }

  const wishlistedProducts =
    detail.slug === 'wishlist'
      ? catalog.filter((p) => wishlistIds.includes(p.id))
      : []

  return (
    <div className="mx-auto max-w-[1040px] space-y-8 px-4 py-8 pb-16 sm:px-6">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-text-muted"
      >
        <Link to="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/more" className="transition-colors hover:text-primary">
          More
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-text">{detail.title}</span>
      </nav>

      <div className="space-y-6 rounded-3xl border border-border/70 bg-surface p-6 shadow-card sm:p-8">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
            {detail.eyebrow}
          </span>
          <h1 className="font-display text-2xl font-bold text-text sm:text-3xl">
            {detail.title}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
            {detail.summary}
          </p>
        </div>

        {detail.slug === 'wishlist' ? (
          wishlistedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {wishlistedProducts.map((product) => (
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
                  reviewCount={product.reviewCount}
                  image={product.image}
                  secondImage={product.secondImage}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-surface-muted/40 p-8 text-center">
              <Heart className="h-7 w-7 text-text-muted" aria-hidden="true" />
              <p className="text-sm font-medium text-text">Your wishlist is empty.</p>
              <p className="text-xs text-text-muted">
                Tap the heart icon on any product card to save it here.
              </p>
            </div>
          )
        ) : (
          detail.highlights.length > 0 && (
            <ul className="space-y-3 border-t border-border pt-5">
              {detail.highlights.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-text">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )
        )}

        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <Link to="/more">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to More</span>
            </Button>
          </Link>

          {detail.ctaLabel && detail.ctaTo && (
            <Link to={detail.ctaTo}>
              <Button variant="primary" size="sm">
                {detail.ctaLabel}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
