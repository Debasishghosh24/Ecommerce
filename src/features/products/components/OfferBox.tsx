import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, Percent } from 'lucide-react'
import type { ProductOffer } from '../types/product.types'
import { calculateEmi } from '../services/productDetail.service'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatCurrency'

interface OfferBoxProps {
  offer?: ProductOffer
  activePrice: number
}

export function OfferBox({ offer, activePrice }: OfferBoxProps) {
  const [isOpen, setIsOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const emi = calculateEmi(activePrice)

  if (!offer && !emi) return null

  const summaryParts: string[] = []
  if (emi) {
    summaryParts.push(
      `EMI ${formatCurrency(emi.monthlyAmount)}/mo for ${emi.months} months`
    )
  }
  if (offer) {
    summaryParts.push(offer.title)
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-surface">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-surface-muted/40"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <Percent className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="truncate text-xs font-medium text-text">
            <span className="font-semibold">Offers & EMI</span>
            {summaryParts.length > 0 && (
              <span className="text-text-muted"> · {summaryParts.join(' · ')}</span>
            )}
          </span>
        </div>

        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-text-muted transition-transform duration-200',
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
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border/70"
          >
            <ul className="space-y-1.5 px-3.5 py-3 text-xs text-text-muted">
              {emi && (
                <li>
                  No-Cost EMI: <span className="font-medium text-text">{formatCurrency(emi.monthlyAmount)}/mo</span> for{' '}
                  {emi.months} months on MegaMart Pay & partner cards
                </li>
              )}
              {offer?.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
