import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import type { ProductSpecGroup } from '../types/product.types'
import { cn } from '@/utils/cn'

interface SpecificationsProps {
  highlights: string[]
  specifications: ProductSpecGroup[]
  description: string
}

export function Specifications({
  highlights,
  specifications,
  description,
}: SpecificationsProps) {
  const [openSection, setOpenSection] = useState<'highlights' | 'specs' | null>(
    'highlights'
  )
  const shouldReduceMotion = useReducedMotion()

  const toggle = (key: 'highlights' | 'specs') => {
    setOpenSection((prev) => (prev === key ? null : key))
  }

  return (
    <div className="divide-y divide-border border-t border-border">
      {/* Highlights Accordion */}
      {highlights.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => toggle('highlights')}
            aria-expanded={openSection === 'highlights'}
            className="flex w-full cursor-pointer items-center justify-between py-4 text-left"
          >
            <span className="text-sm font-medium text-text">Highlights</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-text-muted transition-transform duration-200',
                openSection === 'highlights' && 'rotate-180'
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {openSection === 'highlights' && (
              <motion.div
                initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="space-y-3 pb-5">
                  <ul className="space-y-2 pl-4 text-sm text-text-muted list-disc marker:text-primary/70">
                    {highlights.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                  {description && (
                    <p className="text-xs leading-relaxed text-text-muted/90">
                      {description}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Specifications Accordion */}
      {specifications.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => toggle('specs')}
            aria-expanded={openSection === 'specs'}
            className="flex w-full cursor-pointer items-center justify-between py-4 text-left"
          >
            <span className="text-sm font-medium text-text">Specifications</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-text-muted transition-transform duration-200',
                openSection === 'specs' && 'rotate-180'
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {openSection === 'specs' && (
              <motion.div
                initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="space-y-5 pb-5">
                  {specifications.map((group) => (
                    <div key={group.group} className="space-y-2.5">
                      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                        {group.group}
                      </h3>
                      <dl className="divide-y divide-border/50">
                        {group.items.map((row) => (
                          <div
                            key={row.label}
                            className="grid grid-cols-[120px_1fr] gap-4 py-2 text-xs"
                          >
                            <dt className="text-text-muted">{row.label}</dt>
                            <dd className="font-medium text-text">{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
