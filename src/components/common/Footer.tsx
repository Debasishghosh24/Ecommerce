import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import { BRAND_EMAIL, BRAND_NAME } from '@/utils/brand'
import { cn } from '@/utils/cn'

const footerColumns = [
  {
    title: 'Shop',
    links: [
      { label: 'Electronics & Tech', to: '/shop?category=electronics' },
      { label: 'Fresh Produce', to: '/shop?category=produce' },
      { label: 'Home & Kitchen', to: '/shop?category=home' },
      { label: 'Pantry & Snacks', to: '/shop?category=pantry' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'My Account', to: '/login' },
      { label: 'Shopping Cart', to: '/cart' },
      { label: 'Checkout', to: '/checkout' },
      { label: 'Seller Dashboard', to: '/admin' },
    ],
  },
  {
    title: 'Store Info',
    links: [
      { label: 'About Our Farms', to: '/shop' },
      { label: 'Delivery Zones', to: '/shop' },
      { label: 'Quality Guarantee', to: '/shop' },
      { label: 'Contact Support', to: '/login' },
    ],
  },
]

const trustBadges = [
  { title: 'Free Delivery', subtitle: 'On orders over ₹499' },
  { title: '100% Organic', subtitle: 'Certified local farms' },
  { title: 'Secure Payment', subtitle: '256-bit SSL checkout' },
  { title: 'Easy Returns', subtitle: 'Freshness guaranteed' },
]

export function Footer() {
  const [openCol, setOpenCol] = useState<string | null>(null)

  return (
    <footer className="border-t border-border bg-surface text-text">
      <div className="mx-auto max-w-[1360px] px-4 py-10 pb-24 safe-pb md:px-6 md:py-12 md:pb-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" className="font-display text-2xl font-bold text-primary">
              {BRAND_NAME}
            </Link>
            <p className="text-xs leading-relaxed text-text-muted">
              Your all-in-one single-seller mega mart for electronics, fresh organic produce,
              and everyday home essentials.
            </p>
            <p className="text-xs font-medium text-text wrap-anywhere">{BRAND_EMAIL}</p>
          </div>

          {footerColumns.map((col) => {
            const isExpanded = openCol === col.title
            return (
              <div key={col.title} className="border-b border-border/70 pb-2 md:border-none md:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenCol(isExpanded ? null : col.title)}
                  aria-expanded={isExpanded}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-sm font-semibold text-text md:hidden"
                >
                  <span>{col.title}</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-text-muted transition-transform duration-200',
                      isExpanded && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                <h4 className="hidden text-sm font-semibold text-text md:mb-3 md:block">
                  {col.title}
                </h4>

                <ul
                  className={cn(
                    'space-y-1.5 pb-2 text-xs text-text-muted md:block md:space-y-2 md:pb-0',
                    isExpanded ? 'block' : 'hidden'
                  )}
                >
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="inline-flex min-h-[36px] items-center transition-colors hover:text-primary md:min-h-0"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 border-y border-border py-6 lg:grid-cols-4">
          {trustBadges.map((badge) => (
            <div key={badge.title} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                ✓
              </span>
              <div>
                <p className="text-xs font-semibold text-text">{badge.title}</p>
                <p className="text-[11px] text-text-muted">{badge.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <p>Payments accepted: Visa • Mastercard • Apple Pay</p>
        </div>
      </div>
    </footer>
  )
}
