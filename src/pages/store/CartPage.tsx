import { useState } from 'react'
import type { FormEvent } from 'react'
import { ChevronDown, ShoppingBag, Trash2, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { Button, ProductCard } from '@/components/ui'
import { useProducts } from '@/features/products/hooks/useProducts'
import { useCartStore } from '@/store/cartStore'
import { BRAND_EMAIL } from '@/utils/brand'
import { formatCurrency } from '@/utils/formatCurrency'

const FREE_SHIPPING_THRESHOLD = 499
const BASE_SHIPPING = 99

const PROMO_CODES: Record<string, number> = {
  SAVE10: 0.1,
  MEGA15: 0.15,
}

export default function CartPage() {
  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const clearCart = useCartStore((state) => state.clearCart)

  const [promoInput, setPromoInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)
  const [promoError, setPromoError] = useState('')
  const [showMobileBreakdown, setShowMobileBreakdown] = useState(false)

  const { data: products = [] } = useProducts()
  const reduceMotion = useReducedMotion()

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD
  const shippingCost = items.length > 0 ? BASE_SHIPPING : 0
  const shippingDiscount = qualifiesFreeShipping && items.length > 0 ? BASE_SHIPPING : 0

  const promoRate = appliedPromo ? (PROMO_CODES[appliedPromo] ?? 0) : 0
  const promoDiscount = Math.round(subtotal * promoRate)
  const estimatedTotal = Math.max(0, subtotal + shippingCost - shippingDiscount - promoDiscount)

  const recommended = products.slice(0, 4)

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault()
    const code = promoInput.trim().toUpperCase()
    if (!code) return
    if (PROMO_CODES[code]) {
      setAppliedPromo(code)
      setPromoError('')
      setPromoInput('')
    } else {
      setPromoError('Invalid code. Try SAVE10 or MEGA15.')
    }
  }

  return (
    <div className="mx-auto max-w-[1360px] space-y-10 px-4 py-6 pb-28 md:space-y-12 md:px-6 md:py-8 md:pb-16">
      <div className="space-y-4">
        <h1 className="font-display text-[clamp(1.625rem,4.5vw,2.25rem)] font-bold tracking-tight text-text">
          Your Cart
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 text-xs sm:text-sm">
          <Link
            to="/shop"
            className="font-medium text-text-muted transition-colors hover:text-primary"
          >
            ← Continue Shopping
          </Link>
          <span className="font-semibold text-text">
            {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
          </span>
          <span className="text-text-muted">
            Need Help?{' '}
            <a
              href={`mailto:${BRAND_EMAIL}`}
              className="font-medium text-primary hover:underline"
            >
              {BRAND_EMAIL}
            </a>
          </span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mx-auto max-w-lg rounded-2xl bg-surface p-10 text-center shadow-card">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShoppingBag className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-bold text-text">Your cart is empty</h2>
          <p className="mt-1.5 text-sm text-text-muted">
            Looks like you haven&apos;t added anything to your cart yet.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/deals">
              <Button variant="primary" size="md">
                Browse Top Deals
              </Button>
            </Link>
            <Link to="/category/mobiles">
              <Button variant="outline" size="md">
                Explore Mobiles
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl bg-surface shadow-card">
              <div className="divide-y divide-border">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.productId}
                      layout={!reduceMotion}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="p-5 sm:p-6"
                    >
                      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
                        <div className="flex items-start gap-4 sm:col-span-6">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 shrink-0 rounded-xl bg-surface-muted object-cover"
                          />
                          <div className="min-w-0 space-y-1">
                            <h2 className="line-clamp-2 text-sm font-bold text-text">
                              {item.name}
                            </h2>
                            <p className="text-[11px] text-text-muted">
                              SKU: {item.productId.toUpperCase()}
                            </p>
                            <p className="text-xs font-semibold text-success">In Stock</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:col-span-2 sm:block sm:text-center">
                          <span className="text-xs text-text-muted sm:block">Each</span>
                          <span className="text-sm font-semibold text-text">
                            {formatCurrency(item.price)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between sm:col-span-2 sm:flex-col sm:justify-center">
                          <span className="text-xs text-text-muted sm:mb-1">Quantity</span>
                          <div className="inline-flex items-center rounded-lg border border-border bg-bg">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              className="h-11 w-11 cursor-pointer text-sm font-bold text-text hover:text-primary sm:h-8 sm:w-8"
                            >
                              −
                            </button>
                            <span className="min-w-7 text-center text-xs font-bold text-text">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="h-11 w-11 cursor-pointer text-sm font-bold text-text hover:text-primary sm:h-8 sm:w-8"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 sm:col-span-2 sm:justify-end">
                          <div className="sm:text-right">
                            <span className="block text-xs text-text-muted">Total</span>
                            <span className="text-sm font-bold text-text">
                              {formatCurrency(item.price * item.quantity)}
                            </span>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeItem(item.productId)}
                            className="ml-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-text-muted transition-colors hover:bg-surface-muted hover:text-danger sm:h-7 sm:w-7"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={clearCart}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-text-muted transition-colors hover:text-danger"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Cart</span>
              </button>
            </div>
          </div>

          <aside className="sticky top-20 rounded-2xl bg-surface p-6 shadow-card lg:col-span-4">
            <div className="space-y-5">
              <div>
                <label htmlFor="promo-code" className="block text-xs font-bold text-text">
                  Enter Promo Code
                </label>
                <form onSubmit={handleApplyPromo} className="mt-2 flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try SAVE10 or MEGA15"
                    className="h-10 flex-1 rounded-lg border border-border bg-bg px-3 text-xs text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
                  />
                  <Button type="submit" variant="primary" size="md">
                    Apply
                  </Button>
                </form>
                {promoError && <p className="mt-1.5 text-xs text-danger">{promoError}</p>}
                {appliedPromo && (
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                    <span>Code {appliedPromo} applied</span>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="cursor-pointer underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
                <p className="mt-2 text-xs text-text-muted">
                  <Link to="/login" className="font-semibold text-primary hover:underline">
                    Sign in
                  </Link>{' '}
                  to your account to see available Rewards.
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-bold text-text">Promotions</h3>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-text-muted">
                    Free Shipping on Orders {formatCurrency(FREE_SHIPPING_THRESHOLD)}+
                  </span>
                  <span className="font-semibold text-success">
                    {qualifiesFreeShipping
                      ? `−${formatCurrency(shippingDiscount)}`
                      : `${formatCurrency(FREE_SHIPPING_THRESHOLD - subtotal)} away`}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-text-muted">
                  <span>Subtotal</span>
                  <span className="font-semibold text-text">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Shipping cost</span>
                  <span className="text-text">{formatCurrency(shippingCost)}</span>
                </div>
                {shippingDiscount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Shipping Discount</span>
                    <span>−{formatCurrency(shippingDiscount)}</span>
                  </div>
                )}
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Promo Discount ({appliedPromo})</span>
                    <span>−{formatCurrency(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-text-muted">
                  <span>Estimated GST</span>
                  <span>Included</span>
                </div>

                <div className="flex justify-between border-t border-border pt-3 text-base font-extrabold text-text">
                  <span>Estimated Total</span>
                  <span>{formatCurrency(estimatedTotal)}</span>
                </div>
              </div>

              <Link to="/checkout" className="block">
                <Button variant="primary" size="lg" fullWidth className="uppercase tracking-wider">
                  Checkout
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {recommended.length > 0 && (
        <section className="border-t border-border pt-10">
          <h2 className="mb-6 text-center font-display text-lg font-bold uppercase tracking-widest text-text-muted">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5 lg:gap-5">
            {recommended.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                slug={product.slug}
                name={product.name}
                category={product.category}
                brand={product.brand}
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
        </section>
      )}
      {/* Mobile Sticky Checkout Bar with Expandable Breakdown */}
      {items.length > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom,0px))] z-30 border-t border-border bg-surface/95 px-4 py-3 shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.12)] backdrop-blur-md md:hidden">
          {showMobileBreakdown && (
            <div className="mb-3 space-y-1.5 border-b border-border pb-3 text-xs">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-semibold text-text">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Shipping</span>
                <span className="text-text">{formatCurrency(shippingCost)}</span>
              </div>
              {shippingDiscount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Shipping Discount</span>
                  <span>−{formatCurrency(shippingDiscount)}</span>
                </div>
              )}
              {promoDiscount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Promo ({appliedPromo})</span>
                  <span>−{formatCurrency(promoDiscount)}</span>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowMobileBreakdown((v) => !v)}
              className="flex min-h-[44px] flex-col items-start justify-center text-left"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-text-muted">
                <span>Total</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showMobileBreakdown ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </span>
              <span className="text-base font-extrabold text-text tabular-nums">
                {formatCurrency(estimatedTotal)}
              </span>
            </button>

            <Link to="/checkout" className="flex-1">
              <Button variant="primary" size="lg" fullWidth className="min-h-[44px] uppercase tracking-wider">
                Checkout
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
