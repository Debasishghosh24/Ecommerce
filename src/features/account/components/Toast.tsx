import { CheckCircle2, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

interface ToastProps {
  message: string | null
  onDismiss: () => void
}

export function Toast({ message, onDismiss }: ToastProps) {
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          transition={{ duration: 0.2 }}
          className="fixed right-2 bottom-[calc(76px+env(safe-area-inset-bottom,0px))] left-2 z-50 flex items-center justify-between gap-2.5 rounded-2xl border border-primary/25 bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-xl md:top-5 md:right-5 md:bottom-auto md:left-auto"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{message}</span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="ml-1 cursor-pointer rounded-full p-0.5 text-primary-foreground/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
