import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/utils/cn'

interface SwitchProps {
  id?: string
  checked: boolean
  onChange: (checked: boolean) => void
  ariaLabel: string
}

export function Switch({ id, checked, onChange, ariaLabel }: SwitchProps) {
  const reduceMotion = useReducedMotion()

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary',
        checked ? 'bg-primary' : 'bg-border'
      )}
    >
      <motion.span
        layout
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 500, damping: 32 }
        }
        className={cn(
          'inline-block h-5 w-5 rounded-full bg-white shadow-sm',
          checked ? 'ml-auto' : 'mr-auto'
        )}
      />
    </button>
  )
}
