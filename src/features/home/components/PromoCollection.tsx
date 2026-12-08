import { Link } from 'react-router'
import { cn } from '@/utils/cn'

interface PromoCardItem {
  id: string
  eyebrow: string
  title: string
  to: string
  image: string
  bgClass: string
}

const PROMO_CARDS: PromoCardItem[] = [
  {
    id: 'promo-1',
    eyebrow: 'New Arrivals',
    title: 'AeroFlex Running Sneakers',
    to: '/shop?category=fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    bgClass: 'bg-surface shadow-card',
  },
  {
    id: 'promo-2',
    eyebrow: 'Big Deal On',
    title: 'Nordic Accent Lounge Chair',
    to: '/shop?category=home',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80',
    bgClass: 'bg-surface shadow-card',
  },
  {
    id: 'promo-3',
    eyebrow: 'Big Discount On',
    title: 'UltraBook Pro 2-in-1 Laptop',
    to: '/shop?category=electronics',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80',
    bgClass: 'bg-surface shadow-card',
  },
]

export function PromoCollection() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROMO_CARDS.map((card) => (
          <Link
            key={card.id}
            to={card.to}
            className={cn(
              'group relative flex min-h-[168px] items-center justify-between overflow-hidden rounded-xl p-6 transition-shadow hover:shadow-md',
              card.bgClass
            )}
          >
            <div className="relative z-10 max-w-[58%] space-y-1.5">
              <p className="text-xs font-medium text-gray-600">{card.eyebrow}</p>
              <h3 className="font-display text-lg font-bold leading-snug text-gray-900 sm:text-xl">
                {card.title}
              </h3>
              <div className="flex items-center gap-2 pt-2 text-xs font-semibold text-primary">
                <span>Shop Now</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-0.5">
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
                  </svg>
                </span>
              </div>
            </div>

            <img
              src={card.image}
              alt={card.title}
              loading="lazy"
              className="h-32 w-32 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105 sm:h-36 sm:w-36"
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
