import { motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductCard } from '@/components/ui'
import { useMobiles } from '@/features/mobiles/hooks/useMobiles'
import { getMobileDiscountPercent } from '@/features/mobiles/types/mobiles.types'
import { formatCurrency } from '@/utils/formatCurrency'

export function FeaturedPhones() {
  const { data: mobiles = [], isLoading } = useMobiles()
  const reduceMotion = useReducedMotion()
  const featured = mobiles.filter((m) => m.isFeatured && m.status === 'available').slice(0, 8)

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title="Featured Smartphones"
        subtitle="Top-rated 5G phones across every price tier"
        viewAllTo="/shop?category=mobiles"
      />

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-xl bg-surface p-4 shadow-card" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {featured.map((phone, index) => {
            const discount = getMobileDiscountPercent(phone.mrp, phone.price)
            return (
              <motion.div
                key={phone.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.3,
                  delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.24),
                }}
              >
                <ProductCard
                  id={phone.id}
                  slug={phone.slug}
                  name={`${phone.model} (${phone.ram} | ${phone.storage})`}
                  category={`${phone.battery} • ${phone.display}`}
                  brand={phone.brand}
                  price={phone.price}
                  originalPrice={phone.mrp}
                  discountBadge={discount > 0 ? `${discount}% OFF` : undefined}
                  savingsText={
                    phone.mrp > phone.price
                      ? `You save ${formatCurrency(phone.mrp - phone.price)}`
                      : undefined
                  }
                  rating={phone.rating}
                  reviewCount={phone.reviewCount}
                  image={phone.images[0]}
                />
              </motion.div>
            )
          })}
        </div>
      )}
    </section>
  )
}
