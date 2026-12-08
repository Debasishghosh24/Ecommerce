import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { ChevronRight, RotateCcw, ShieldCheck, Star, Truck } from 'lucide-react'
import { Button, Card, ProductCard } from '@/components/ui'
import { BuyBar } from '@/features/products/components/BuyBar'
import { ColorSelector } from '@/features/products/components/ColorSelector'
import { OfferBox } from '@/features/products/components/OfferBox'
import { PriceBlock } from '@/features/products/components/PriceBlock'
import { ProductDetailsSkeleton } from '@/features/products/components/ProductDetailsSkeleton'
import { ProductGallery } from '@/features/products/components/ProductGallery'
import { Reviews } from '@/features/products/components/Reviews'
import { Specifications } from '@/features/products/components/Specifications'
import { VariantSelector } from '@/features/products/components/VariantSelector'
import {
  useProductDetail,
  useRelatedProducts,
} from '@/features/products/hooks/useProducts'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'

export default function ProductDetailsPage() {
  const params = useParams<{ slug?: string; id?: string }>()
  const slug = params.slug ?? params.id ?? ''
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { data: product, isLoading, isError, refetch } = useProductDetail(slug)
  const { data: relatedProducts = [] } = useRelatedProducts(
    product?.rawCategory ?? '',
    product?.id ?? ''
  )

  const addItem = useCartStore((state) => state.addItem)
  const cartItems = useCartStore((state) => state.items)
  const wishlistIds = useWishlistStore((state) => state.ids)
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)
  const { isAuthenticated, openAuthModal } = useAuth()

  const [justAdded, setJustAdded] = useState(false)
  const addedTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current)
      }
    }
  }, [])

  const urlColor = searchParams.get('color') ?? ''
  const urlVariant = searchParams.get('variant') ?? ''

  const selectedColor = useMemo(() => {
    if (!product) return undefined
    return (
      product.colors.find((c) => c.id === urlColor && c.inStock) ??
      product.colors.find((c) => c.inStock) ??
      product.colors[0]
    )
  }, [product, urlColor])

  const selectedVariant = useMemo(() => {
    if (!product || product.variants.length === 0) return undefined
    return (
      product.variants.find((v) => v.id === urlVariant && v.stock > 0) ??
      product.variants.find((v) => v.stock > 0) ??
      product.variants[0]
    )
  }, [product, urlVariant])

  if (isLoading) {
    return <ProductDetailsSkeleton />
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6">
        <Card className="space-y-4 text-center">
          <p className="text-sm text-text-muted">
            Unable to load this product right now.
          </p>
          <Button variant="outline" onClick={() => void refetch()}>
            Try again
          </Button>
        </Card>
      </div>
    )
  }

  if (!product || !selectedColor) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6">
        <Card className="space-y-4 text-center">
          <p className="text-sm text-text-muted">Product not found.</p>
          <Link to="/shop">
            <Button variant="outline">Back to Shop</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const updateSelectionInUrl = (nextColorId: string, nextVariantId?: string) => {
    const next = new URLSearchParams(searchParams)
    next.set('color', nextColorId)
    if (nextVariantId) {
      next.set('variant', nextVariantId)
    } else {
      next.delete('variant')
    }
    setSearchParams(next, { replace: true })
  }

  const handleSelectColor = (colorId: string) => {
    updateSelectionInUrl(colorId, selectedVariant?.id)
  }

  const handleSelectVariant = (variantId: string) => {
    updateSelectionInUrl(selectedColor.id, variantId)
  }

  const activePrice = selectedVariant?.price ?? product.price
  const activeMrp = selectedVariant ? selectedVariant.mrp : product.mrp
  const effectiveStock = selectedColor.inStock
    ? (selectedVariant?.stock ?? product.stock)
    : 0
  const isOutOfStock = effectiveStock <= 0
  const cartProductId = selectedVariant
    ? `${product.id}-${selectedColor.id}-${selectedVariant.id}`
    : `${product.id}-${selectedColor.id}`
  const isInCart = cartItems.some((item) => item.productId === cartProductId)
  const isWishlisted = wishlistIds.includes(product.id)

  const cartItemName = selectedVariant
    ? `${product.name} (${selectedColor.name}, ${selectedVariant.label})`
    : product.colors.length > 1
      ? `${product.name} (${selectedColor.name})`
      : product.name

  const handleAddToBag = () => {
    if (isOutOfStock) return
    addItem({
      productId: cartProductId,
      name: cartItemName,
      price: activePrice,
      image: selectedColor.images[0] ?? selectedColor.thumbnail,
    })
    setJustAdded(true)
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current)
    }
    addedTimerRef.current = window.setTimeout(() => setJustAdded(false), 1800)
  }

  const handleBuyNow = () => {
    if (isOutOfStock) return
    if (!isInCart) {
      addItem({
        productId: cartProductId,
        name: cartItemName,
        price: activePrice,
        image: selectedColor.images[0] ?? selectedColor.thumbnail,
      })
    }
    if (!isAuthenticated) {
      openAuthModal('login', () => navigate('/checkout'))
      return
    }
    navigate('/checkout')
  }

  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-4 pb-28 md:px-6 md:pb-20 lg:pb-16">
      {/* Breadcrumb: Home / Category / Brand / Product */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-nowrap items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-text-muted no-scrollbar md:mb-6 md:flex-wrap"
      >
        <Link to="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <Link to={product.categoryHref} className="transition-colors hover:text-primary">
          {product.category}
        </Link>
        {product.brand && (
          <>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link
              to={product.brandHref ?? product.categoryHref}
              className="transition-colors hover:text-primary"
            >
              {product.brand}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        <span className="max-w-[260px] truncate font-medium text-text sm:max-w-md">
          {product.name}
        </span>
      </nav>

      {/* Main 60/40 Layout */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left (~60%): Sticky vertical thumbnail gallery (unchanged) */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <ProductGallery
            key={selectedColor.id}
            images={selectedColor.images}
            productName={product.name}
            isWishlisted={isWishlisted}
            onToggleWishlist={() => {
              if (!isAuthenticated) {
                openAuthModal('login', () => toggleWishlist(product.id))
                return
              }
              toggleWishlist(product.id)
            }}
          />
        </div>

        {/* Right (~40%): Boutique product info panel */}
        <div className="space-y-6 lg:col-span-5">
          {/* 1. Small spaced uppercase brand name + short elegant display title */}
          <div className="space-y-2">
            {product.brand && (
              <Link
                to={product.brandHref ?? product.categoryHref}
                className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-text-muted transition-colors hover:text-primary"
              >
                {product.brand}
              </Link>
            )}

            <h1
              className="wrap-anywhere text-[clamp(1.5rem,4.5vw,2.125rem)] font-normal leading-tight tracking-tight text-text"
              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
            >
              {product.name}
            </h1>

            {/* 2. Quiet rating line + Stock status */}
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                <span className="font-medium text-text">{product.rating.toFixed(1)}</span>
              </span>
              <span>·</span>
              <span>{product.reviewCount.toLocaleString('en-IN')} reviews</span>
              <span>·</span>
              <span
                className={
                  isOutOfStock
                    ? 'font-semibold text-danger'
                    : 'font-semibold text-success'
                }
              >
                {isOutOfStock
                  ? 'Out of stock'
                  : `In Stock (${effectiveStock} units)`}
              </span>
            </div>
          </div>

          {/* Three info chips: shipping, warranty, returnPolicy */}
          {(product.shipping || product.warranty || product.returnPolicy) && (
            <div className="flex flex-wrap gap-2">
              {product.shipping && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-text-muted">
                  <Truck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {product.shipping}
                </span>
              )}
              {product.warranty && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-text-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {product.warranty}
                </span>
              )}
              {product.returnPolicy && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-text-muted">
                  <RotateCcw className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {product.returnPolicy}
                </span>
              )}
            </div>
          )}

          {/* 3. Price: large light weight, struck MRP, "You save" in teal */}
          <PriceBlock price={activePrice} mrp={activeMrp} />

          <div className="border-t border-border/70" />

          {/* 4. Color: round swatches with ring on selected */}
          <ColorSelector
            colors={product.colors}
            selectedColorId={selectedColor.id}
            onSelectColor={handleSelectColor}
          />

          {/* 5. Storage / Variant: slim segmented control with sliding highlight */}
          {product.variants.length > 0 && selectedVariant && (
            <VariantSelector
              heading={product.variantHeading}
              variants={product.variants}
              selectedVariantId={selectedVariant.id}
              onSelectVariant={handleSelectVariant}
            />
          )}

          {/* 6. Offers and EMI: one thin-bordered row that expands */}
          <OfferBox offer={product.offer} activePrice={activePrice} />

          {/* 7 & 8. Full-width "Add to Bag", outlined "Buy Now", 3 icon notes, scroll-triggered bar */}
          <BuyBar
            title={product.name}
            price={activePrice}
            isOutOfStock={isOutOfStock}
            isInCart={isInCart}
            justAdded={justAdded}
            isWishlisted={isWishlisted}
            onToggleWishlist={() => {
              if (!isAuthenticated) {
                openAuthModal('login', () => toggleWishlist(product.id))
                return
              }
              toggleWishlist(product.id)
            }}
            onAddToBag={handleAddToBag}
            onBuyNow={handleBuyNow}
          />

          {/* 9. Highlights, Specifications, Reviews as clean accordions */}
          <div className="pt-2">
            <Specifications
              highlights={product.highlights}
              specifications={product.specifications}
              description={product.description}
            />
            <Reviews
              rating={product.rating}
              reviewCount={product.reviewCount}
              reviews={product.reviews}
            />
          </div>
        </div>
      </div>

      {/* Related Products Row */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 space-y-5 border-t border-border pt-10">
          <h2 className="font-display text-xl font-bold text-text">
            Related Products
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar scroll-smooth snap-x snap-mandatory md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0 lg:grid-cols-5 lg:gap-5">
            {relatedProducts.map((item) => (
              <div key={item.id} className="w-[46%] shrink-0 snap-start md:w-auto">
                <ProductCard
                  id={item.id}
                  slug={item.slug}
                  name={item.name}
                  brand={item.brand}
                  category={item.category}
                  price={item.price}
                  originalPrice={item.originalPrice}
                  discountBadge={item.discountBadge}
                  rating={item.rating}
                  reviewCount={item.reviewCount}
                  image={item.image}
                  secondImage={item.secondImage}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
