import { motion, useReducedMotion } from 'motion/react'
import type { ProductVariantOption } from '../types/product.types'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatCurrency'

interface VariantSelectorProps {
  heading: string
  variants: ProductVariantOption[]
  selectedVariantId: string
  onSelectVariant: (variantId: string) => void
}

function getStockNote(stock: number): { text: string; toneClass: string } {
  if (stock <= 0) {
    return { text: 'Out of stock', toneClass: 'text-danger' }
  }
  if (stock === 1) {
    return { text: 'Only 1 left', toneClass: 'text-amber-600 dark:text-amber-400' }
  }
  if (stock <= 5) {
    return { text: `${stock} left in stock`, toneClass: 'text-amber-600 dark:text-amber-400' }
  }
  return { text: 'In stock, ready to ship', toneClass: 'text-primary' }
}

export function VariantSelector({
  heading,
  variants,
  selectedVariantId,
  onSelectVariant,
}: VariantSelectorProps) {
  const shouldReduceMotion = useReducedMotion()

  if (variants.length === 0) return null

  const active = variants.find((v) => v.id === selectedVariantId) ?? variants[0]
  const basePrice = variants[0].price
  const diff = active.price - basePrice
  const stockNote = getStockNote(active.stock)

  return (
    <section aria-label={`${heading} selection`} className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium uppercase tracking-wider text-text-muted">
          {heading}
        </span>
        <div className="flex items-center gap-2">
          {diff !== 0 && (
            <span className="font-medium text-text tabular-nums">
              {diff > 0 ? `+${formatCurrency(diff)}` : `-${formatCurrency(Math.abs(diff))}`}
            </span>
          )}
          <span className={cn('font-medium', stockNote.toneClass)}>
            {stockNote.text}
          </span>
        </div>
      </div>

      {/* Slim segmented control with sliding highlight */}
      <div className="inline-flex w-full rounded-xl border border-border/80 bg-surface-muted/70 p-1">
        {variants.map((variant) => {
          const isSelected = variant.id === active.id
          const isOutOfStock = variant.stock <= 0

          return (
            <button
              key={variant.id}
              type="button"
              disabled={isOutOfStock}
              onClick={() => onSelectVariant(variant.id)}
              aria-pressed={isSelected}
              className={cn(
                'relative flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                isSelected ? 'text-text' : 'text-text-muted hover:text-text',
                isOutOfStock ? 'cursor-not-allowed opacity-45 line-through' : 'cursor-pointer'
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="variant-segment-highlight"
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 34 }
                  }
                  className="absolute inset-0 rounded-lg bg-surface shadow-xs border border-border/60"
                />
              )}
              <span className="relative z-10">{variant.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
