import {
  HERO_BOTTOM_PROMO_SLIDES,
  HERO_TOP_PROMO_SLIDES,
} from '@/features/home/api/home.mock'
import { HeroMainSlider } from '@/features/home/components/HeroMainSlider'
import { HeroPromoSlider } from '@/features/home/components/HeroPromoSlider'

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 pt-5 sm:px-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-5">
          <HeroPromoSlider
            slides={HERO_TOP_PROMO_SLIDES}
            autoplayDelayMs={6000}
            ariaLabel="Seasonal fruit and beverage promotions"
          />
          <HeroPromoSlider
            slides={HERO_BOTTOM_PROMO_SLIDES}
            autoplayDelayMs={7000}
            ariaLabel="Daily farm greens, bakery, and dairy promotions"
          />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <HeroMainSlider />
        </div>
      </div>
    </section>
  )
}
