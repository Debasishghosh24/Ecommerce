import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'motion/react'
import { formatCurrency } from '@/utils/formatCurrency'

interface PriceBlockProps {
  price: number
  mrp?: number
}

export function PriceBlock({ price, mrp }: PriceBlockProps) {
  const shouldReduceMotion = useReducedMotion()
  const [displayPrice, setDisplayPrice] = useState(price)
  const prevPriceRef = useRef(price)

  useEffect(() => {
    const start = prevPriceRef.current
    if (start === price || shouldReduceMotion) {
      prevPriceRef.current = price
      setDisplayPrice(price)
      return
    }

    const controls = animate(start, price, {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayPrice(Math.round(latest)),
      onComplete: () => {
        prevPriceRef.current = price
        setDisplayPrice(price)
      },
    })

    return () => {
      controls.stop()
      prevPriceRef.current = price
    }
  }, [price, shouldReduceMotion])

  const savings = typeof mrp === 'number' && mrp > price ? mrp - price : 0

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="text-3xl font-light tracking-tight tabular-nums text-text sm:text-[34px]">
          {formatCurrency(displayPrice)}
        </span>

        {typeof mrp === 'number' && mrp > price && (
          <span className="text-sm text-text-muted line-through tabular-nums">
            {formatCurrency(mrp)}
          </span>
        )}

        {savings > 0 && (
          <span className="text-sm font-medium text-primary tabular-nums">
            You save {formatCurrency(savings)}
          </span>
        )}
      </div>
      <p className="text-xs text-text-muted">Inclusive of all taxes</p>
    </div>
  )
}
