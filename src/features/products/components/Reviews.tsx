import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, Star } from 'lucide-react'
import type { ProductReview } from '../types/product.types'
import { cn } from '@/utils/cn'

interface ReviewsProps {
  rating: number
  reviewCount: number
  reviews: ProductReview[]
}

export function Reviews({ rating, reviewCount, reviews }: ReviewsProps) {
  const [isOpen, setIsOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="border-t border-b border-border">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between py-4 text-left"
      >
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-medium text-text">Reviews</span>
          <span className="inline-flex items-center gap-1 text-xs text-text-muted">
            <Star className="h-3 w-3 fill-primary text-primary" />
            {rating.toFixed(1)} · {reviewCount.toLocaleString('en-IN')}
          </span>
        </div>

        <ChevronDown
          className={cn(
            'h-4 w-4 text-text-muted transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="divide-y divide-border/60 pb-4">
              {reviews.map((review) => (
                <article key={review.id} className="space-y-1.5 py-3.5 first:pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-0.5 text-xs font-medium text-text">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        {review.rating}
                      </span>
                      <h3 className="text-xs font-medium text-text">{review.title}</h3>
                    </div>
                    <span className="text-[11px] text-text-muted">{review.date}</span>
                  </div>

                  <p className="text-xs leading-relaxed text-text-muted">
                    {review.comment}
                  </p>

                  <div className="text-[11px] text-text-muted/80">
                    {review.author}
                    {review.verified && ' · Verified Buyer'}
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
