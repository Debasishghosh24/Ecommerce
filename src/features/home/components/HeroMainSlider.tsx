import { Link } from 'react-router'
import { Button, Carousel } from '@/components/ui'
import { HERO_MAIN_SLIDES } from '@/features/home/api/home.mock'
import type { HeroCarouselSlide } from '@/features/home/types/home.types'
import { cn } from '@/utils/cn'

export function HeroMainSlider() {
  return (
    <Carousel<HeroCarouselSlide>
      slides={HERO_MAIN_SLIDES}
      autoplayDelayMs={5000}
      dotTone="light"
      dotsClassName="bottom-5 left-6 sm:left-10"
      ariaLabel="Featured storefront promotions"
      className="shadow-card"
      renderSlide={(slide) => (
        <div
          className={cn(
            'grid min-h-[340px] items-center gap-4 p-5 pb-12 sm:h-[380px] sm:grid-cols-12 sm:p-10 sm:pb-12 lg:h-[432px]',
            slide.bgClass
          )}
        >
          <div className="z-10 space-y-2.5 sm:col-span-7 sm:space-y-3">
            {slide.badge && (
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                {slide.badge}
              </span>
            )}
            <h2 className="line-clamp-3 font-display text-[clamp(1.375rem,4.5vw,2.625rem)] font-bold leading-tight text-white">
              {slide.title}
            </h2>
            <p className="line-clamp-2 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
              {slide.subtitle}
            </p>
            <div className="pt-1">
              <Link to={slide.ctaTo} className="block sm:inline-block">
                <Button variant="accent" size="lg" className="w-full sm:w-auto">
                  {slide.ctaLabel}
                </Button>
              </Link>
            </div>
          </div>

          <div className="sm:col-span-5">
            <img
              src={slide.image}
              alt={slide.title}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-lg sm:aspect-auto sm:h-68 lg:h-72"
            />
          </div>
        </div>
      )}
    />
  )
}
