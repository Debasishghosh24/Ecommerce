import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/utils/cn'

interface FloatingCardProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
}

export function FloatingCard({
  children,
  delay = 0,
  duration = 5,
  className,
}: FloatingCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={
        reduceMotion
          ? undefined
          : {
              duration,
              delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }
      }
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
