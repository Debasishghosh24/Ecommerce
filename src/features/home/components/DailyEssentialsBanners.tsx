import { Link } from 'react-router'
import { Button } from '@/components/ui'

export function DailyEssentialsBanners() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-primary p-6 text-primary-foreground shadow-card sm:flex-row sm:px-8">
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                Pantry Favorites
              </span>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Daily Essentials, Delivered Fresh
              </h3>
              <p className="max-w-sm text-xs text-white/80 sm:text-sm">
                Stock up on organic grains, raw honey, and cold-pressed oils.
              </p>
              <div className="pt-1">
                <Link to="/shop?category=pantry">
                  <Button variant="accent" size="sm">
                    Shop Pantry
                  </Button>
                </Link>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&q=80"
              alt="Organic honey and pantry jars"
              loading="lazy"
              className="h-32 w-44 shrink-0 rounded-xl object-cover sm:h-36 sm:w-52"
            />
          </div>

          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-surface p-6 text-text shadow-card sm:flex-row sm:px-8">
            <div className="space-y-2 text-center sm:text-left">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Work &amp; Play
              </span>
              <h3 className="font-display text-xl font-bold sm:text-2xl">
                Laptops, Keyboards &amp; Gear
              </h3>
              <p className="max-w-sm text-xs text-text-muted sm:text-sm">
                Upgrade your desk with mechanical keyboards and 4K displays.
              </p>
              <div className="pt-1">
                <Link to="/shop?category=electronics">
                  <Button variant="primary" size="sm">
                    Shop Tech
                  </Button>
                </Link>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80"
              alt="Wireless mechanical keyboard"
              loading="lazy"
              className="h-32 w-44 shrink-0 rounded-xl object-cover sm:h-36 sm:w-52"
            />
          </div>
        </div>

        <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-2xl p-6 shadow-card lg:col-span-4">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80"
            alt="Specialty coffee and cocoa"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative z-10 space-y-2 rounded-xl bg-surface/95 p-5 shadow-md backdrop-blur-xs">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Craft Beverages
            </span>
            <h3 className="font-display text-lg font-bold text-text">
              Specialty Roasts &amp; Matcha
            </h3>
            <p className="text-xs text-text-muted">
              Single-origin beans and ceremonial green tea.
            </p>
            <div className="pt-1">
              <Link to="/shop?category=beverages">
                <Button variant="primary" size="sm">
                  Shop Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
