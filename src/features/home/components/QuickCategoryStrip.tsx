import { Link } from 'react-router'
import { QUICK_CATEGORIES } from '@/features/home/api/home.mock'

export function QuickCategoryStrip() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 md:px-6">
      <div className="flex gap-2.5 overflow-x-auto pb-2 no-scrollbar scroll-smooth snap-x snap-mandatory md:grid md:grid-cols-5 md:gap-3 md:overflow-visible md:pb-0 lg:grid-cols-10">
        {QUICK_CATEGORIES.map((category) => (
          <Link
            key={category.id}
            to={
              category.slug
                ? `/category/${category.slug === 'produce' ? 'groceries' : category.slug}`
                : '/shop'
            }
            className="hover-lift group flex w-[88px] shrink-0 snap-start flex-col items-center justify-between rounded-2xl bg-surface px-2 py-3 text-center shadow-card md:w-auto md:py-3.5"
          >
            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#EAF2F0] p-1.5 md:h-16 md:w-16">
              {category.image ? (
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <svg
                  className="h-7 w-7 text-primary"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
                  <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
                  <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
                  <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
                </svg>
              )}
            </div>
            <span className="mt-2.5 line-clamp-1 text-xs font-medium text-text group-hover:text-primary">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
