import { Loader2 } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui'

interface SaveBarProps {
  visible: boolean
  canSave: boolean
  isSaving: boolean
  onDiscard: () => void
  onSave: () => void
}

export function SaveBar({
  visible,
  canSave,
  isSaving,
  onDiscard,
  onSave,
}: SaveBarProps) {
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduceMotion ? false : { y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? undefined : { y: 40, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom,0px))] z-40 mx-auto flex max-w-lg items-center justify-between gap-2 rounded-2xl border border-border bg-surface/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md md:inset-x-auto md:bottom-5 md:left-1/2 md:-translate-x-1/2 md:rounded-full md:px-5"
        >
          <span className="text-xs font-semibold text-text sm:text-sm">
            You have unsaved changes
          </span>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onDiscard}
              className="rounded-full"
            >
              Discard
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              disabled={!canSave || isSaving}
              onClick={onSave}
              className="rounded-full px-5"
            >
              {isSaving && (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              )}
              <span>Save changes</span>
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
