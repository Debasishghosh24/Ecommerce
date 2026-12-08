import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, Heart, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatCurrency'

interface BuyBarProps {
  title: string
  price: number
  isOutOfStock: boolean
  isInCart: boolean
  justAdded: boolean
  isWishlisted?: boolean
  onToggleWishlist?: () => void
  onAddToBag: () => void
  onBuyNow: () => void
}

export function BuyBar({
  title,
  price,
  isOutOfStock,
  isInCart,
  justAdded,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onBuyNow,
}: BuyBarProps) {
  const shouldReduceMotion = useReducedMotion()
  const inlineRef = useRef<HTMLDivElement | null>(null)
  const [isScrolledPast, setIsScrolledPast] = useState(false)

  useEffect(() => {
    const el = inlineRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolledPast(!entry.isIntersecting)
      },
      { threshold: 0 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const showAddedState = justAdded || isInCart

  return (
    <>
      {/* Inline Boutique Action Stack */}
      <div ref={inlineRef} className="space-y-4 pt-1">
        <div className="space-y-2.5">
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={onAddToBag}
            className={cn(
              'flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium tracking-wide transition-colors',
              isOutOfStock
                ? 'cursor-not-allowed bg-surface-muted text-text-muted'
                : 'cursor-pointer bg-primary text-primary-foreground hover:bg-primary-hover'
            )}
          >
            {isOutOfStock ? (
              'Out of Stock'
            ) : showAddedState ? (
              <>
                <Check className="h-4 w-4" />
                Added to Bag
              </>
            ) : (
              'Add to Bag'
            )}
          </button>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={onBuyNow}
            className={cn(
              'flex h-12 w-full items-center justify-center rounded-xl border text-sm font-medium tracking-wide transition-colors',
              isOutOfStock
                ? 'cursor-not-allowed border-border text-text-muted opacity-50'
                : 'cursor-pointer border-primary text-primary hover:bg-primary/[0.04]'
            )}
          >
            Buy Now
          </button>
        </div>

        {/* Three small icon notes: delivery, warranty, returns */}
        <div className="grid grid-cols-3 gap-2 pt-2 text-center">
          <div className="flex flex-col items-center gap-1.5">
            <Truck className="h-4 w-4 text-primary/80" />
            <span className="text-[11px] leading-tight text-text-muted">
              Free Delivery
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary/80" />
            <span className="text-[11px] leading-tight text-text-muted">
              1-Year Warranty
            </span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <RotateCcw className="h-4 w-4 text-primary/80" />
            <span className="text-[11px] leading-tight text-text-muted">
              7-Day Returns
            </span>
          </div>
        </div>
      </div>

      {/* Slim desktop floating bar: shown ONLY after main buttons scroll out of view */}
      <AnimatePresence>
        {isScrolledPast && (
          <motion.div
            initial={shouldReduceMotion ? false : { y: 64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { y: 64, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 z-30 hidden border-t border-border bg-surface/95 backdrop-blur lg:block"
          >
            <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-6 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-text">{title}</p>
                <p className="text-xs text-text-muted tabular-nums">
                  {formatCurrency(price)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={onAddToBag}
                  className={cn(
                    'flex h-10 items-center justify-center gap-1.5 rounded-xl px-5 text-xs font-medium transition-colors',
                    isOutOfStock
                      ? 'cursor-not-allowed bg-surface-muted text-text-muted'
                      : 'cursor-pointer bg-primary text-primary-foreground hover:bg-primary-hover'
                  )}
                >
                  {showAddedState ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Added to Bag
                    </>
                  ) : (
                    'Add to Bag'
                  )}
                </button>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={onBuyNow}
                  className={cn(
                    'flex h-10 items-center justify-center rounded-xl border px-5 text-xs font-medium transition-colors',
                    isOutOfStock
                      ? 'cursor-not-allowed border-border text-text-muted opacity-50'
                      : 'cursor-pointer border-primary text-primary hover:bg-primary/[0.04]'
                  )}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile fixed slim bottom bar */}
      <div className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom,0px))] z-30 border-t border-border bg-surface/95 px-3 py-2.5 backdrop-blur md:bottom-0 md:px-4 md:safe-pb lg:hidden">
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-text tabular-nums">
              {formatCurrency(price)}
            </p>
            <p className="truncate text-[11px] text-text-muted">{title}</p>
          </div>
          {onToggleWishlist && (
            <button
              type="button"
              onClick={onToggleWishlist}
              aria-pressed={isWishlisted}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-text transition-colors hover:border-primary"
            >
              <Heart
                className={cn(
                  'h-4 w-4',
                  isWishlisted ? 'fill-red-500 text-red-500' : 'text-text-muted'
                )}
                aria-hidden="true"
              />
            </button>
          )}
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={onAddToBag}
            className={cn(
              'flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors',
              isOutOfStock
                ? 'cursor-not-allowed bg-surface-muted text-text-muted'
                : 'cursor-pointer bg-primary text-primary-foreground hover:bg-primary-hover'
            )}
          >
            {showAddedState ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              'Add to Cart'
            )}
          </button>
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={onBuyNow}
            className={cn(
              'flex h-11 items-center justify-center rounded-xl border px-3.5 text-xs font-semibold transition-colors',
              isOutOfStock
                ? 'cursor-not-allowed border-border text-text-muted opacity-50'
                : 'cursor-pointer border-primary text-primary hover:bg-primary/[0.04]'
            )}
          >
            Buy Now
          </button>
        </div>
      </div>
    </>
  )
}
