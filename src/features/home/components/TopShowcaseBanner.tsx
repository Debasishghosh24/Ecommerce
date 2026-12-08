import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { Tag } from 'lucide-react'
import { Link } from 'react-router'
import { TOP_SHOWCASE_SLIDES } from '@/features/home/api/home.mock'
import { cn } from '@/utils/cn'

export function TopShowcaseBanner() {
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  const plugins = useMemo(
    () =>
      prefersReducedMotion
        ? []
        : [Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true })],
    [prefersReducedMotion]
  )

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, plugins)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const isDebouncingRef = useRef(false)

  const canNavigate = () => {
    if (isDebouncingRef.current) return false
    isDebouncingRef.current = true
    window.setTimeout(() => {
      isDebouncingRef.current = false
    }, 260)
    return true
  }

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
    <section className="mx-auto max-w-[1360px] px-4 pt-5 sm:px-6">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured mega mart showcase"
        onMouseEnter={() => getAutoplay()?.stop()}
        onMouseLeave={() => getAutoplay()?.play()}
        onTouchStart={() => getAutoplay()?.stop()}
        onTouchEnd={() => getAutoplay()?.play()}
        onFocusCapture={() => getAutoplay()?.stop()}
        onBlurCapture={handleBlur}
        className="relative overflow-hidden rounded-2xl bg-[#E6F3EA] shadow-md ring-1 ring-primary/10"
      >
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex touch-pan-y">
            {TOP_SHOWCASE_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="relative flex aspect-[4/3] min-h-[280px] min-w-0 flex-[0_0_100%] items-end px-5 py-8 pb-11 sm:aspect-auto sm:min-h-[340px] sm:items-center sm:px-14 sm:py-12 lg:aspect-[16/7] lg:px-16"
              >
                <img
                  src={slide.image}
                  alt={`${slide.titleLine1} ${slide.titleLine2}`}
                  className="absolute inset-0 h-full w-full object-cover object-right contrast-105 saturate-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#E6F3EA]/95 via-[#E6F3EA]/75 to-[#E6F3EA]/30 sm:bg-gradient-to-r sm:from-[#E6F3EA]/90 sm:via-[#ECF5EE]/45 sm:via-40% sm:to-transparent sm:to-65%"
                />

                <span className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-extrabold tracking-wide text-accent-foreground shadow-sm sm:top-5 sm:right-5 sm:px-4 sm:py-1.5 sm:text-xs">
                  <Tag className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{slide.discountLabel}</span>
                </span>

                <div className="relative z-10 w-full max-w-lg space-y-2.5 sm:space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-text shadow-xs sm:px-3.5 sm:text-xs">
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                    <span>{slide.badge}</span>
                  </span>

                  <h1 className="font-display text-[clamp(1.625rem,5vw,3.125rem)] font-extrabold leading-[1.06] tracking-tight text-text">
                    <span className="block">{slide.titleLine1}</span>
                    <span className="block text-primary">{slide.titleLine2}</span>
                  </h1>

                  <p className="line-clamp-2 max-w-md text-xs text-text-muted sm:text-base">
                    {slide.subtitle}
                  </p>

                  <div className="pt-1">
                    <Link
                      to={slide.ctaTo}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover sm:w-auto"
                    >
                      <span>{slide.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (canNavigate()) emblaApi?.scrollPrev()
          }}
          aria-label="Previous showcase slide"
          className="absolute top-1/2 left-3 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-gray-800 shadow-md transition-transform hover:scale-105 hover:bg-white md:flex lg:left-4"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => {
            if (canNavigate()) emblaApi?.scrollNext()
          }}
          aria-label="Next showcase slide"
          className="absolute top-1/2 right-3 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-gray-800 shadow-md transition-transform hover:scale-105 hover:bg-white md:flex lg:right-4"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
          </svg>
        </button>

        <div className="absolute right-4 bottom-3 z-20 flex items-center gap-1.5 sm:right-6 sm:bottom-4">
          {TOP_SHOWCASE_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Go to showcase slide ${index + 1}`}
              className={cn(
                'h-2.5 w-2.5 cursor-pointer rounded-full transition-all',
                index === selectedIndex
                  ? 'bg-primary scale-110'
                  : 'bg-gray-900/25 hover:bg-gray-900/50'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
