import { useState } from 'react'
import { Plus } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { cn } from '@/utils/cn'

export interface AccountFaqItem {
  id: string
  question: string
  answer: string
}

interface FaqAccordionProps {
  title?: string
  items: AccountFaqItem[]
}

export function FaqAccordion({ title = 'FAQs', items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)
  const reduceMotion = useReducedMotion()

  return (
    <section className="rounded-3xl border border-border/80 bg-surface p-5 shadow-card sm:p-6">
      <h2 className="mb-4 font-display text-base font-bold text-text sm:text-lg">
        {title}
      </h2>

      <div className="space-y-2.5">
        {items.map((item) => {
          const isOpen = openId === item.id
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-border/70 bg-bg/50 transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left"
              >
                <span className="text-sm font-semibold text-text">
                  {item.question}
                </span>
                <Plus
                  className={cn(
                    'h-4 w-4 shrink-0 text-primary transition-transform duration-200',
                    isOpen && 'rotate-45'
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
                    <p className="px-4 pb-4 text-xs leading-relaxed text-text-muted sm:text-sm">
                      {item.answer}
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
