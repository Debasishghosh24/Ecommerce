import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { useMobileLaunchBanners } from '@/features/mobiles/hooks/useMobiles'
import { cn } from '@/utils/cn'

const NAV_DEBOUNCE_MS = 260

export function HeroCarousel() {
  const { data: banners = [], isLoading } = useMobileLaunchBanners()
  const reduceMotion = useReducedMotion()

  const plugins = useMemo(
    () =>
      reduceMotion
        ? []
        : [Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })],
    [reduceMotion]
  )

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 'auto' },
    plugins
  )
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [snapCount, setSnapCount] = useState(0)
  const isDebouncingRef = useRef(false)

  const syncCarouselState = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setSnapCount(emblaApi.scrollSnapList().length)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', syncCarouselState)
    emblaApi.on('reInit', syncCarouselState)
    return () => {
      emblaApi.off('select', syncCarouselState)
      emblaApi.off('reInit', syncCarouselState)
    }
  }, [emblaApi, syncCarouselState])

  const getAutoplay = () =>
    emblaApi?.plugins()?.autoplay as
    | { stop: () => void; play: () => void; reset?: () => void }
    | undefined

  const canNavigate = () => {
    if (isDebouncingRef.current) return false
    isDebouncingRef.current = true
    window.setTimeout(() => {
      isDebouncingRef.current = false
    }, NAV_DEBOUNCE_MS)
    return true
  }

  const handlePrev = () => {
    if (!emblaApi || !canNavigate()) return
    emblaApi.scrollPrev()
    getAutoplay()?.reset?.()
  }

  const handleNext = () => {
    if (!emblaApi || !canNavigate()) return
    emblaApi.scrollNext()
    getAutoplay()?.reset?.()
  }

  const handleDotClick = (index: number) => {
    if (!emblaApi || !canNavigate()) return
    emblaApi.scrollTo(index)
    getAutoplay()?.reset?.()
  }

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      getAutoplay()?.play()
    }
  }

  if (isLoading) {
    return (
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="h-48 animate-pulse rounded-2xl bg-surface-muted" />
          <div className="hidden h-48 animate-pulse rounded-2xl bg-surface-muted md:block" />
          <div className="hidden h-48 animate-pulse rounded-2xl bg-surface-muted md:block" />
        </div>
      </section>
    )
  }

  const dotTotal = snapCount > 0 ? snapCount : Math.max(1, Math.ceil(banners.length / 3))

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-[1360px] px-4 sm:px-6"
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Mobile launch highlights"
        onMouseEnter={() => getAutoplay()?.stop()}
        onMouseLeave={() => getAutoplay()?.play()}
        onFocusCapture={() => getAutoplay()?.stop()}
        onBlurCapture={handleBlur}
        className="relative"
      >
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex touch-pan-y gap-4">
            {banners.map((banner) => (
              <div
                key={banner.id}
                className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_calc(50%-8px)] lg:flex-[0_0_calc(33.333%-11px)]"
              >
                <Link
                  to={banner.to}
                  className={cn(
                    'group relative flex h-44 items-center justify-between gap-3 overflow-hidden rounded-2xl p-4 shadow-card transition-shadow hover:shadow-card-hover sm:h-48 sm:p-5',
                    banner.bgClass
                  )}
                >
                  <div className="z-10 min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                        {banner.brand}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-text">
                        <span className="text-amber-500">★</span>
                        {banner.rating.toFixed(1)}
                      </span>
                    </div>

                    <h2 className="line-clamp-1 font-display text-base font-extrabold text-text sm:text-lg">
                      {banner.title}
                    </h2>
                    <p className="line-clamp-1 text-xs text-text-muted">{banner.subtitle}</p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-extrabold text-accent-foreground">
                        {banner.priceLabel}
                      </span>
                      <span className="text-[11px] font-semibold text-primary group-hover:underline">
                        {banner.ctaLabel} →
                      </span>
                    </div>
                  </div>

                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="h-28 w-28 shrink-0 rounded-xl object-contain transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-32"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous launch banners"
          className="absolute top-1/2 -left-3 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-surface text-text shadow-md ring-1 ring-border transition-transform hover:scale-105 hover:text-primary sm:flex"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next launch banners"
          className="absolute top-1/2 -right-3 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-surface text-text shadow-md ring-1 ring-border transition-transform hover:scale-105 hover:text-primary sm:flex"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mt-4 flex items-center justify-center gap-1.5">
          {Array.from({ length: dotTotal }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleDotClick(index)}
              aria-label={`Go to launch banner page ${index + 1}`}
              className={cn(
                'h-2 cursor-pointer rounded-full transition-all',
                index === selectedIndex
                  ? 'w-6 bg-primary'
                  : 'w-2 bg-text-muted/30 hover:bg-text-muted/60'
              )}
            />
          ))}
        </div>
      </div>
    </motion.section>
  )
}
