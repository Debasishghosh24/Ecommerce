import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Heart,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { ImageZoom } from './ImageZoom'
import { cn } from '@/utils/cn'

interface ProductGalleryProps {
  images: string[]
  productName: string
  isWishlisted: boolean
  onToggleWishlist: () => void
}

function getTouchDistance(touches: React.TouchList): number {
  const dx = touches[0].clientX - touches[1].clientX
  const dy = touches[0].clientY - touches[1].clientY
  return Math.hypot(dx, dy)
}

export function ProductGallery({
  images,
  productName,
  isWishlisted,
  onToggleWishlist,
}: ProductGalleryProps) {
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [lightboxZoom, setLightboxZoom] = useState(1)
  const [copied, setCopied] = useState(false)

  const thumbListRef = useRef<HTMLDivElement | null>(null)
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([])
  const pinchStartDistRef = useRef<number | null>(null)
  const pinchStartZoomRef = useRef<number>(1)
  const lastTapRef = useRef<number>(0)

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: images.length > 1 })

  const safeIndex = images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0

  const selectImage = useCallback(
    (index: number) => {
      if (images.length === 0) return
      const next = ((index % images.length) + images.length) % images.length
      setActiveIndex(next)
      emblaApi?.scrollTo(next)
    },
    [images.length, emblaApi]
  )

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setActiveIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi])

  useEffect(() => {
    const activeThumb = thumbRefs.current[safeIndex]
    activeThumb?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [safeIndex])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    setLightboxZoom(1)
    pinchStartDistRef.current = null
  }, [])

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    setLightboxZoom(1)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }

      if (lightboxIndex !== null) {
        if (e.key === 'Escape') closeLightbox()
        if (e.key === 'ArrowLeft') {
          setLightboxZoom(1)
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + images.length) % images.length
          )
        }
        if (e.key === 'ArrowRight') {
          setLightboxZoom(1)
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % images.length
          )
        }
        return
      }

      if (e.key === 'ArrowLeft') {
        selectImage(safeIndex - 1)
      } else if (e.key === 'ArrowRight') {
        selectImage(safeIndex + 1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, closeLightbox, images.length, safeIndex, selectImage])

  const scrollThumbnails = (direction: 'up' | 'down') => {
    const container = thumbListRef.current
    if (!container) return
    container.scrollBy({
      top: direction === 'up' ? -180 : 180,
      behavior: 'smooth',
    })
  }

  const handleShare = async () => {
    const shareUrl = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: productName, url: shareUrl })
        return
      }
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore user-cancelled share dialog
    }
  }

  // Pinch-to-zoom & double-tap in the full-screen viewer for touch devices
  const handleLightboxTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pinchStartDistRef.current = getTouchDistance(e.touches)
      pinchStartZoomRef.current = lightboxZoom
    }
  }

  const handleLightboxTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const currentDist = getTouchDistance(e.touches)
      const scale = pinchStartZoomRef.current * (currentDist / pinchStartDistRef.current)
      setLightboxZoom(Math.min(3, Math.max(1, Number(scale.toFixed(2)))))
    }
  }

  const handleLightboxTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchStartDistRef.current = null
    }
    if (e.changedTouches.length === 1 && e.touches.length === 0) {
      const now = Date.now()
      if (now - lastTapRef.current < 280) {
        setLightboxZoom((z) => (z > 1.2 ? 1 : 2.2))
        lastTapRef.current = 0
      } else {
        lastTapRef.current = now
      }
    }
  }

  const renderActionButtons = () => (
    <div
      className="absolute top-3.5 right-3.5 z-20 flex flex-col gap-2"
      onClick={(e) => e.stopPropagation()}
      onPointerMove={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onToggleWishlist}
        aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        className={cn(
          'flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-surface/95 shadow-sm backdrop-blur transition-colors hover:bg-surface',
          isWishlisted ? 'text-red-500' : 'text-text-muted hover:text-text'
        )}
      >
        <Heart className={cn('h-4 w-4', isWishlisted && 'fill-red-500 text-red-500')} />
      </button>
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share product"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-surface/95 text-text-muted shadow-sm backdrop-blur transition-colors hover:bg-surface hover:text-text"
      >
        {copied ? (
          <Check className="h-4 w-4 text-success" />
        ) : (
          <Share2 className="h-4 w-4" />
        )}
      </button>
    </div>
  )

  return (
    <>
      {/* Desktop: Sticky vertical thumbnail panel + main image with lens/portal zoom */}
      <div className="hidden md:flex md:gap-3.5 lg:sticky lg:top-24">
        {/* Left: Vertical thumbnail panel (76px squares, same height as main image) */}
        <div className="flex h-[460px] w-[76px] shrink-0 flex-col items-center gap-1.5 xl:h-[520px]">
          {images.length > 5 && (
            <button
              type="button"
              onClick={() => scrollThumbnails('up')}
              aria-label="Scroll thumbnails up"
              className="flex h-6 w-full shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          )}

          <div
            ref={thumbListRef}
            className="flex flex-1 flex-col gap-2 overflow-y-auto py-0.5 pr-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((src, idx) => {
              const isActive = idx === safeIndex
              return (
                <button
                  key={`${src}-${idx}`}
                  ref={(el) => {
                    thumbRefs.current[idx] = el
                  }}
                  type="button"
                  onClick={() => selectImage(idx)}
                  onMouseEnter={() => selectImage(idx)}
                  aria-label={`View image ${idx + 1} of ${images.length}`}
                  aria-pressed={isActive}
                  className={cn(
                    'h-[76px] w-[76px] shrink-0 cursor-pointer overflow-hidden rounded-xl bg-surface-muted/80 p-1.5 transition-all',
                    isActive
                      ? 'border-2 border-primary ring-2 ring-primary/15'
                      : 'border border-border hover:border-primary/50'
                  )}
                >
                  <img
                    src={src}
                    alt={`${productName} thumbnail ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              )
            })}
          </div>

          {images.length > 5 && (
            <button
              type="button"
              onClick={() => scrollThumbnails('down')}
              aria-label="Scroll thumbnails down"
              className="flex h-6 w-full shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Right: Single large main image (does NOT scale or move; lens + portal zoom via ImageZoom) */}
        <ImageZoom
          src={images[safeIndex]}
          alt={`${productName} view ${safeIndex + 1}`}
          onOpenViewer={() => openLightbox(safeIndex)}
          className="flex h-[460px] flex-1 cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-surface-muted/90 xl:h-[520px]"
          imgClassName="h-full w-full object-contain p-6"
        >
          {renderActionButtons()}

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  selectImage(safeIndex - 1)
                }}
                onPointerMove={(e) => e.stopPropagation()}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-surface/90 text-text shadow-sm backdrop-blur transition-colors hover:bg-surface hover:text-primary"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  selectImage(safeIndex + 1)
                }}
                onPointerMove={(e) => e.stopPropagation()}
                aria-label="Next image"
                className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-surface/90 text-text shadow-sm backdrop-blur transition-colors hover:bg-surface hover:text-primary"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          <div className="pointer-events-none absolute bottom-3.5 right-3.5 z-20 rounded-full border border-border/70 bg-surface/90 px-2.5 py-1 text-xs font-semibold text-text shadow-xs backdrop-blur">
            {safeIndex + 1} / {images.length}
          </div>
        </ImageZoom>
      </div>

      {/* Mobile: Swipeable main image + horizontal thumbnail row below */}
      <div className="space-y-3 md:hidden">
        <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-surface-muted/90">
          {renderActionButtons()}

          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {images.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="min-w-0 flex-[0_0_100%]"
                  onClick={() => openLightbox(idx)}
                >
                  <div className="aspect-square w-full p-6">
                    <img
                      src={src}
                      alt={`${productName} view ${idx + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full border border-border/70 bg-surface/90 px-2.5 py-0.5 text-[11px] font-semibold text-text backdrop-blur">
            {safeIndex + 1} / {images.length}
          </div>
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {images.map((src, idx) => {
              const isActive = idx === safeIndex
              return (
                <button
                  key={`${src}-mobile-thumb-${idx}`}
                  type="button"
                  onClick={() => selectImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={cn(
                    'h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl bg-surface-muted/80 p-1.5 transition-all',
                    isActive
                      ? 'border-2 border-primary ring-2 ring-primary/15'
                      : 'border border-border'
                  )}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Full-screen zoomable gallery viewer (supports click zoom + touch pinch & double-tap) */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col bg-black/92 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} full-screen viewer`}
          >
            <div
              className="flex items-center justify-between text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs font-medium text-white/80">
                {lightboxIndex + 1} / {images.length} · {productName}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxZoom((s) => (s >= 2 ? 1 : 2))}
                  aria-label={lightboxZoom > 1 ? 'Zoom out' : 'Zoom in'}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  {lightboxZoom > 1 ? (
                    <ZoomOut className="h-4 w-4" />
                  ) : (
                    <ZoomIn className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className="relative flex flex-1 touch-none items-center justify-center overflow-auto py-4"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleLightboxTouchStart}
              onTouchMove={handleLightboxTouchMove}
              onTouchEnd={handleLightboxTouchEnd}
            >
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setLightboxZoom(1)
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev - 1 + images.length) % images.length
                    )
                  }}
                  aria-label="Previous image"
                  className="absolute left-2 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/25"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <img
                src={images[lightboxIndex]}
                alt={`${productName} zoomed view ${lightboxIndex + 1}`}
                onClick={() => setLightboxZoom((s) => (s === 1 ? 2 : 1))}
                style={{ transform: `scale(${lightboxZoom})` }}
                className={cn(
                  'max-h-[76vh] max-w-full rounded-xl object-contain transition-transform duration-150',
                  lightboxZoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                )}
              />

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setLightboxZoom(1)
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % images.length
                    )
                  }}
                  aria-label="Next image"
                  className="absolute right-2 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/25"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {images.length > 1 && (
              <div
                className="flex justify-center gap-2 overflow-x-auto py-2"
                onClick={(e) => e.stopPropagation()}
              >
                {images.map((src, idx) => (
                  <button
                    key={`${src}-lb-thumb-${idx}`}
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx)
                      setLightboxZoom(1)
                    }}
                    className={cn(
                      'h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-white/10 p-1 transition-all',
                      lightboxIndex === idx
                        ? 'border-accent opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    )}
                  >
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
