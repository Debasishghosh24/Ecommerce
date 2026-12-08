import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui'
import { TopDealsFilters } from '@/features/home/components/TopDealsFilters'
import type { TopDealsFiltersProps } from '@/features/home/components/TopDealsFilters'
import { useUIStore } from '@/store/uiStore'

export function TopDealsBottomSheet(props: TopDealsFiltersProps) {
  const isOpen = useUIStore((state) => state.isDealsFilterSheetOpen)
  const setOpen = useUIStore((state) => state.setDealsFilterSheetOpen)
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/45"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Filter and sort deals"
            initial={reduceMotion ? false : { y: '100%' }}
            animate={{ y: 0 }}
            exit={reduceMotion ? undefined : { y: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 bottom-0 z-10 flex max-h-[85dvh] flex-col rounded-t-2xl bg-bg shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-3.5 rounded-t-2xl">
              <h2 className="text-sm font-bold text-text">Filter &amp; Sort</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer text-xs font-semibold text-text-muted hover:text-text"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <TopDealsFilters {...props} />
            </div>

            <div className="flex items-center gap-3 border-t border-border bg-surface p-4">
              <Button
                variant="outline"
                size="md"
                fullWidth
                onClick={() => {
                  props.onReset()
                  setOpen(false)
                }}
              >
                Reset
              </Button>
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setOpen(false)}
              >
                Apply Filters
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
