import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FocusEvent, ReactNode } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { cn } from '@/utils/cn'

export interface CarouselProps<T> {
  slides: T[]
  renderSlide: (slide: T, index: number) => ReactNode
  autoplayDelayMs?: number
  dotTone?: 'light' | 'dark'
  dotsClassName?: string
  ariaLabel?: string
  className?: string
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export function Carousel<T>({
  slides,
  renderSlide,
  autoplayDelayMs,
  dotTone = 'light',
  dotsClassName,
  ariaLabel = 'Promotional carousel',
  className,
}: CarouselProps<T>) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const shouldAutoplay = Boolean(autoplayDelayMs && autoplayDelayMs > 0 && !prefersReducedMotion)

  const plugins = useMemo(
    () =>
      shouldAutoplay
        ? [
            Autoplay({
              delay: autoplayDelayMs,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]
        : [],
    [autoplayDelayMs, shouldAutoplay]
  )

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, plugins)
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

  const getAutoplay = useCallback(() => {
    return emblaApi?.plugins()?.autoplay as
      | { stop: () => void; play: () => void }
      | undefined
  }, [emblaApi])

  const handleMouseEnter = () => getAutoplay()?.stop()
  const handleMouseLeave = () => getAutoplay()?.play()
  const handleTouchStart = () => getAutoplay()?.stop()
  const handleTouchEnd = () => getAutoplay()?.play()
  const handleFocusCapture = () => getAutoplay()?.stop()
  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      getAutoplay()?.play()
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      className={cn('relative overflow-hidden rounded-2xl', className)}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {slides.map((slide, index) => (
            <div key={index} className="min-w-0 flex-[0_0_100%]">
              {renderSlide(slide, index)}
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 && (
        <div className={cn('absolute bottom-4 left-6 z-20 flex items-center gap-1.5', dotsClassName)}>
          {slides.map((_, index) => {
            const isActive = index === selectedIndex
            return (
              <button
                key={index}
                type="button"
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'h-2 cursor-pointer rounded-full transition-all',
                  isActive
                    ? 'w-6 bg-accent'
                    : dotTone === 'light'
                      ? 'w-2 bg-white/40 hover:bg-white/70'
                      : 'w-2 bg-primary/25 hover:bg-primary/50'
                )}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
