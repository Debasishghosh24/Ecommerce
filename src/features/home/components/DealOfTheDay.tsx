import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FocusEvent } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui'
import { useDealOfTheDayProducts } from '@/features/products/hooks/useProducts'
import { FALLBACK_PRODUCT_IMAGE, type MappedProduct } from '@/services/productService'
import { cn } from '@/utils/cn'
import { formatINR } from '@/utils/currency'

function splitSeconds(totalSeconds: number) {
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds }
}

function DealCard({
  item,
  elapsed,
  initialSeconds,
}: {
  item: MappedProduct
  elapsed: number
  initialSeconds: number
}) {
  const remaining = Math.max(0, initialSeconds - elapsed)
  const { days, hours, minutes, seconds } = splitSeconds(remaining)

  const units = [
    { label: 'DAYS', value: String(days) },
    { label: 'HRS', value: String(hours).padStart(2, '0') },
    { label: 'MINS', value: String(minutes).padStart(2, '0') },
    { label: 'SECS', value: String(seconds).padStart(2, '0') },
  ]

  return (
    <article className="grid h-full grid-cols-1 items-center gap-4 rounded-xl bg-surface p-4 shadow-card sm:gap-5 sm:p-6 md:grid-cols-12">
      <div className="relative flex items-center justify-center md:col-span-5">
        <span className="absolute top-0 left-0 z-10 rounded-full bg-accent px-3 py-0.5 text-[11px] font-bold uppercase text-accent-foreground">
          {item.discountPercent > 0 ? `Save ${item.discountPercent}%` : 'SALE'}
        </span>
        <Link to={`/products/${item.id}`} className="block w-full pt-5">
          <img
            src={item.thumbnail}
            alt={item.title}
            width={240}
            height={176}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_PRODUCT_IMAGE
            }}
            className="mx-auto h-36 w-full object-contain transition-transform duration-300 hover:scale-105 sm:h-44"
          />
        </Link>
      </div>

      <div className="min-w-0 space-y-2.5 md:col-span-7 md:space-y-3">
        <Link
          to={`/products/${item.id}`}
          className="line-clamp-2 block font-display text-base font-bold leading-snug text-text transition-colors hover:text-primary sm:text-lg"
        >
          {item.title}
        </Link>

        <p className="line-clamp-2 text-xs leading-relaxed text-text-muted sm:line-clamp-3">
          {item.description}
        </p>

        <div className="flex flex-wrap items-baseline gap-2.5 pt-0.5">
          {item.mrp > item.price && (
            <span className="text-sm text-text-muted line-through">
              {formatINR(item.mrp)}
            </span>
          )}
          <span className="text-base font-bold text-primary">
            {formatINR(item.price)}
          </span>
        </div>

        <div className="flex items-start gap-1 pt-0.5 sm:gap-1.5">
          {units.map((unit, idx) => (
            <div key={unit.label} className="flex items-start gap-1 sm:gap-1.5">
              <div className="flex flex-col items-center">
                <span className="flex h-9 min-w-[36px] items-center justify-center rounded-md bg-primary px-1.5 text-xs font-bold text-primary-foreground sm:h-10 sm:min-w-[44px] sm:px-2 sm:text-base">
                  {unit.value}
                </span>
                <span className="mt-1 text-[9px] font-semibold tracking-wider text-text-muted sm:text-[10px]">
                  {unit.label}
                </span>
              </div>
              {idx < units.length - 1 && (
                <span className="pt-2 text-xs font-bold text-text-muted sm:text-sm">:</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

export function DealOfTheDay() {
  const { data: deals = [], isLoading, isError, refetch } = useDealOfTheDayProducts()
  const [elapsed, setElapsed] = useState(0)
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsed((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const plugins = useMemo(
    () =>
      prefersReducedMotion
        ? []
        : [Autoplay({ delay: 6000, stopOnInteraction: false, stopOnMouseEnter: true })],
    [prefersReducedMotion]
  )

  const slidePairs = useMemo(() => {
    const pairs: MappedProduct[][] = []
    for (let i = 0; i < deals.length; i += 2) {
      pairs.push(deals.slice(i, i + 2))
    }
    return pairs
  }, [deals])

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: slidePairs.length > 1 }, plugins)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  const getAutoplay = () =>
    emblaApi?.plugins()?.autoplay as { stop: () => void; play: () => void } | undefined

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      getAutoplay()?.play()
    }
  }

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <Link
          to="/deals"
          className="group inline-flex items-center gap-2.5 rounded-full bg-accent p-1 pr-4 text-accent-foreground shadow-[0_6px_20px_-4px_rgba(154,230,66,0.75)] ring-2 ring-primary/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_24px_-4px_rgba(154,230,66,0.9)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-white">
            %
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
            <h2 className="text-xs font-extrabold uppercase tracking-wider sm:text-sm">
              Deal of the Day
            </h2>
          </span>
          <span className="hidden rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white transition-transform group-hover:translate-x-0.5 sm:inline-block">
            Shop All →
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous deals"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next deals"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text-muted transition-colors hover:border-primary hover:text-primary"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="h-64 animate-pulse rounded-xl bg-surface shadow-card" />
          <div className="hidden h-64 animate-pulse rounded-xl bg-surface shadow-card lg:block" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center gap-3 rounded-xl bg-surface p-8 text-center shadow-card">
          <p className="text-sm text-text-muted">Unable to load today&apos;s deals right now.</p>
          <Button variant="outline" size="sm" onClick={() => void refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          {/* Mobile horizontal snap row */}
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar scroll-smooth snap-x snap-mandatory md:hidden">
            {deals.map((item, idx) => (
              <div key={item.id} className="w-[78%] shrink-0 snap-start">
                <DealCard
                  item={item}
                  elapsed={elapsed}
                  initialSeconds={(14 + idx * 3) * 86400 + 21687}
                />
              </div>
            ))}
          </div>

          {/* Tablet / Desktop Embla carousel */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Deal of the Day carousel"
            onMouseEnter={() => getAutoplay()?.stop()}
            onMouseLeave={() => getAutoplay()?.play()}
            onFocusCapture={() => getAutoplay()?.stop()}
            onBlurCapture={handleBlur}
            className="hidden md:block"
          >
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex touch-pan-y">
                {slidePairs.map((pair, pairIdx) => (
                  <div
                    key={pairIdx}
                    className="grid min-w-0 flex-[0_0_100%] grid-cols-1 gap-4 lg:grid-cols-2"
                  >
                    {pair.map((item, idx) => (
                      <DealCard
                        key={item.id}
                        item={item}
                        elapsed={elapsed}
                        initialSeconds={(14 + (pairIdx * 2 + idx) * 3) * 86400 + 21687}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2">
              {slidePairs.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Go to deal slide ${index + 1}`}
                  className={cn(
                    'h-1.5 cursor-pointer rounded-full transition-all',
                    index === selectedIndex
                      ? 'w-7 bg-primary'
                      : 'w-1.5 bg-text-muted/30 hover:bg-text-muted/60'
                  )}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
