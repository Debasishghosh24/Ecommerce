import { useEffect, useState } from 'react'
import { Check, Heart, ShoppingBag, Star } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { FALLBACK_PRODUCT_IMAGE } from '@/services/productService'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn } from '@/utils/cn'
import { formatINR } from '@/utils/currency'

export interface ProductCardProps {
  id: string
  slug: string
  name: string
  category: string
  brand?: string
  packSize?: string
  price: number
  originalPrice?: number
  discountBadge?: string
  savingsText?: string
  deliveryText?: string
  rating?: number
  reviewCount?: number
  image: string
  secondImage?: string
  imageFit?: 'cover' | 'contain'
  compact?: boolean
  className?: string
}

function isCutoutPhoto(src: string, explicitFit?: 'cover' | 'contain'): boolean {
  if (explicitFit) return explicitFit === 'contain'
  return (
    src.startsWith('data:image/') ||
    /\.png(?:\?|$)/i.test(src) ||
    /\.svg(?:\?|$)/i.test(src)
  )
}

const SHUTTER_STRIPS = [0, 1, 2, 3, 4] as const
const STRIP_STAGGER_S = 0.04
const STRIP_DURATION_S = 0.29

export function ProductCard({
  id,
  slug,
  name,
  category,
  brand,
  packSize,
  price,
  originalPrice,
  discountBadge,
  rating = 4.8,
  image,
  secondImage,
  imageFit,
  className,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const cartQuantity = useCartStore(
    (state) => state.items.find((item) => item.productId === id)?.quantity ?? 0
  )
  const isWishlisted = useWishlistStore((state) => state.ids.includes(id))
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)
  const { isAuthenticated, openAuthModal } = useAuth()

  const [justAdded, setJustAdded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)')
    const sync = () => setIsTouchDevice(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!justAdded) return
    const timer = window.setTimeout(() => setJustAdded(false), 1400)
    return () => window.clearTimeout(timer)
  }, [justAdded])

  const discountPercent =
    originalPrice && originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : discountBadge
        ? Math.abs(parseInt(discountBadge.replace(/[^0-9]/g, ''), 10)) || 0
        : 0

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      productId: id,
      name,
      price,
      image,
    })
    setJustAdded(true)
  }

  const handleToggleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    const snapshot = {
      id,
      slug,
      name,
      brand,
      category,
      price,
      originalPrice,
      rating,
      image,
    }
    if (!isAuthenticated) {
      openAuthModal('login', () => toggleWishlist(id, snapshot))
      return
    }
    toggleWishlist(id, snapshot)
  }

  const enableShutter = Boolean(secondImage) && !isTouchDevice && !reduceMotion
  const enableSweep = !secondImage && !isTouchDevice && !reduceMotion
  const showChecked = justAdded || cartQuantity > 0
  const primaryImgClass = isCutoutPhoto(image, imageFit)
    ? 'object-contain p-3'
    : 'object-cover'
  const secondaryImgClass =
    secondImage && isCutoutPhoto(secondImage, imageFit)
      ? 'object-contain p-3'
      : 'object-cover'

  return (
    <article
      onMouseEnter={() => {
        if (!isTouchDevice) setIsHovered(true)
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'hover-lift group mx-auto flex h-full w-full flex-col overflow-hidden rounded-[14px] border border-border/60 bg-surface shadow-card lg:max-w-[230px]',
        className
      )}
    >
      {/* 1:1 square edge-to-edge image area */}
      <div className="relative aspect-square w-full overflow-hidden bg-surface-muted">
        <Link to={`/products/${slug}`} className="relative block h-full w-full">
          {/* Underneath image (revealed on shutter open when secondImage exists) */}
          {secondImage ? (
            <>
              <img
                src={secondImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className={cn('absolute inset-0 h-full w-full', secondaryImgClass)}
              />

              {enableShutter ? (
                SHUTTER_STRIPS.map((stripIdx) => {
                  const leftPct = stripIdx * 20
                  const rightPct = Math.max(0, 100 - (stripIdx + 1) * 20 - 0.3)
                  const closedClip = `inset(0% ${rightPct}% 0% ${leftPct}%)`
                  const openClip = `inset(100% ${rightPct}% 0% ${leftPct}%)`

                  return (
                    <motion.div
                      key={stripIdx}
                      aria-hidden={stripIdx > 0}
                      initial={false}
                      animate={{
                        clipPath: isHovered ? openClip : closedClip,
                      }}
                      transition={{
                        duration: STRIP_DURATION_S,
                        delay: isHovered
                          ? stripIdx * STRIP_STAGGER_S
                          : (SHUTTER_STRIPS.length - 1 - stripIdx) * STRIP_STAGGER_S,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="pointer-events-none absolute inset-0 bg-surface-muted"
                    >
                      <img
                        src={image}
                        alt={stripIdx === 0 ? name : ''}
                        loading="lazy"
                        className={cn('h-full w-full', primaryImgClass)}
                      />
                    </motion.div>
                  )
                })
              ) : (
                <img
                  src={image}
                  alt={name}
                  loading="lazy"
                  className={cn('relative h-full w-full', primaryImgClass)}
                />
              )}
            </>
          ) : (
            <>
              <img
                src={image}
                alt={name}
                width={400}
                height={400}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_PRODUCT_IMAGE
                }}
                className={cn('h-full w-full', primaryImgClass)}
              />
              {enableSweep && (
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{ x: isHovered ? '130%' : '-130%' }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
              )}
            </>
          )}
        </Link>

        {/* Wishlist heart on top right, subtle glass background */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`
          }
          className="absolute top-1.5 right-1.5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/75 shadow-xs backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-black/45">
          <motion.span
            key={isWishlisted ? 'liked' : 'unliked'}
            initial={reduceMotion ? false : { scale: 0.75 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            className="flex items-center justify-center"
          >
            <Heart
              className={cn(
                'h-4 w-4 transition-colors',
                isWishlisted
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-700 hover:text-red-500 dark:text-gray-200'
              )}
              aria-hidden="true"
            />
          </motion.span>
          </span>
        </button>

        {/* Tiny rating chip on bottom left of image */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-0.5 text-[11px] font-semibold text-gray-900 shadow-xs backdrop-blur-sm dark:bg-black/65 dark:text-white">
          <Star className="h-3 w-3 fill-primary text-primary" aria-hidden="true" />
          <span>{rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Compact card body: 10px padding & tightened line spacing */}
      <div className="flex flex-1 flex-col justify-between gap-1.5 p-2.5">
        <div className="space-y-0.5 leading-tight">
          <p className="truncate text-[10px] font-semibold uppercase leading-tight tracking-[0.14em] text-text-muted">
            {brand ?? category}
            {packSize ? ` · ${packSize}` : ''}
          </p>
          <Link
            to={`/products/${slug}`}
            className="line-clamp-2 min-h-[2.4em] text-sm font-medium leading-tight text-text transition-colors hover:text-primary"
          >
            {name}
          </Link>
        </div>

        {/* One row: price, struck MRP + discount %, round 36px bag icon button */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="text-sm font-bold text-text tabular-nums">
                {formatINR(price)}
              </span>
              {originalPrice && originalPrice > price && (
                <span className="text-[11px] text-text-muted line-through tabular-nums">
                  {formatINR(originalPrice)}
                </span>
              )}
            </div>
            {discountPercent > 0 && (
              <p className="text-[11px] font-semibold text-primary">
                Save {discountPercent}%
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label="Add to cart"
            className={cn(
              'flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs transition-transform duration-150 hover:bg-primary-hover active:scale-95',
              justAdded && 'ring-2 ring-primary/30 ring-offset-1 ring-offset-surface'
            )}
          >
            {showChecked ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
