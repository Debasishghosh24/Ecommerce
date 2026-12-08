import { motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ProductCard } from '@/components/ui'
import {
  getCategoryDiscountPercent,
  type CategoryProduct,
} from '../types/category.types'
import { formatCurrency } from '@/utils/formatCurrency'

interface CategoryFeaturedGridProps {
  title: string
  subtitle: string
  viewAllTo: string
  products: CategoryProduct[]
}

export function CategoryFeaturedGrid({
  title,
  subtitle,
  viewAllTo,
  products,
}: CategoryFeaturedGridProps) {
  const reduceMotion = useReducedMotion()
  const featured = products
    .filter((p) => p.isFeatured && p.status === 'available')
    .slice(0, 8)

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading title={title} subtitle={subtitle} viewAllTo={viewAllTo} />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
        {featured.map((product, index) => {
          const discount = getCategoryDiscountPercent(product.mrp, product.price)
          return (
            <motion.div
              key={product.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.3,
                delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.24),
              }}
            >
              <ProductCard
                id={product.id}
                slug={product.slug}
                name={product.name}
                category={product.subType}
                brand={product.brand}
                price={product.price}
                originalPrice={product.mrp}
                discountBadge={discount > 0 ? `${discount}% OFF` : undefined}
                savingsText={
                  product.mrp > product.price
                    ? `You save ${formatCurrency(product.mrp - product.price)}`
                    : undefined
                }
                rating={product.rating}
                reviewCount={product.reviewCount}
                image={product.images[0]}
                secondImage={product.images[1]}
              />
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
