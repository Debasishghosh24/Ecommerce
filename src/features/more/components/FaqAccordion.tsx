import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import type { FaqItem } from '../types/more.types'
import { cn } from '@/utils/cn'

interface FaqAccordionProps {
  items: FaqItem[]
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)
  const reduceMotion = useReducedMotion()

  if (items.length === 0) return null

  return (
    <section
      id="faq-section"
      aria-labelledby="faq-heading"
      className="space-y-4 rounded-3xl border border-border/70 bg-surface p-5 shadow-card sm:p-7"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <HelpCircle className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 id="faq-heading" className="font-display text-lg font-bold text-text sm:text-xl">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-text-muted">
            Quick answers on delivery, returns, payments, and warranties
          </p>
        </div>
      </div>

      <div className="divide-y divide-border">
        {items.map((faq) => {
          const isOpen = openId === faq.id
          return (
            <div key={faq.id}>
              <button
                type="button"
                onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
              >
                <div className="space-y-0.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {faq.category}
                  </span>
                  <h3 className="text-sm font-semibold text-text">{faq.question}</h3>
                </div>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-text-muted transition-transform duration-200',
                    isOpen && 'rotate-180 text-primary'
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 text-xs leading-relaxed text-text-muted sm:text-sm">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
