import { Link } from 'react-router'
import { Button, Carousel } from '@/components/ui'
import type { HeroCarouselSlide } from '@/features/home/types/home.types'
import { cn } from '@/utils/cn'

export interface HeroPromoSliderProps {
  slides: HeroCarouselSlide[]
  autoplayDelayMs: number
  ariaLabel: string
}

export function HeroPromoSlider({
  slides,
  autoplayDelayMs,
  ariaLabel,
}: HeroPromoSliderProps) {
  return (
    <Carousel<HeroCarouselSlide>
      slides={slides}
      autoplayDelayMs={autoplayDelayMs}
      dotTone="dark"
      dotsClassName="bottom-3.5 left-5 sm:left-6"
      ariaLabel={ariaLabel}
      className="shadow-card"
      renderSlide={(slide) => (
        <div
          className={cn(
            'flex h-[208px] items-center justify-between gap-4 px-5 pt-4 pb-10 sm:px-6',
            slide.bgClass
          )}
        >
          <div className="min-w-0 flex-1 space-y-1.5">
            {slide.badge && (
              <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                {slide.badge}
              </span>
            )}
            <h2 className="line-clamp-1 font-display text-base font-bold leading-snug sm:text-lg">
              {slide.title}
            </h2>
            <p className="line-clamp-1 text-xs opacity-75">{slide.subtitle}</p>
            <div className="pt-1">
              <Link to={slide.ctaTo}>
                <Button variant="accent" size="sm">
                  {slide.ctaLabel}
                </Button>
              </Link>
            </div>
          </div>

          <img
            src={slide.image}
            alt={slide.title}
            className="h-28 w-28 shrink-0 rounded-xl object-cover shadow-xs sm:h-32 sm:w-32"
          />
        </div>
      )}
    />
  )
}
