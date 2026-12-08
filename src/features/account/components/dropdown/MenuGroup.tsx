import { ChevronRight, type LucideIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'

export interface DropdownMenuItem {
  label: string
  to: string
  icon: LucideIcon
  chip?: string
}

interface MenuGroupProps {
  title: string
  items: DropdownMenuItem[]
  baseDelayIndex: number
  onNavigate: () => void
}

export function MenuGroup({
  title,
  items,
  baseDelayIndex,
  onNavigate,
}: MenuGroupProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="space-y-1">
      <p className="px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-text-muted">
        {title}
      </p>

      <div className="space-y-0.5">
        {items.map((item, idx) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.to}
              initial={reduceMotion ? false : { opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.16,
                delay: reduceMotion ? 0 : (baseDelayIndex + idx) * 0.02,
              }}
            >
              <Link
                to={item.to}
                role="menuitem"
                onClick={onNavigate}
                className="group relative flex min-h-[42px] items-center justify-between gap-2.5 overflow-hidden rounded-xl px-2.5 py-1.5 text-sm font-medium text-text transition-colors hover:bg-primary/[0.06] hover:text-primary focus-visible:outline-2 focus-visible:outline-primary before:absolute before:top-2 before:bottom-2 before:left-0 before:w-[3px] before:rounded-r before:bg-accent before:opacity-0 before:transition-opacity hover:before:opacity-100"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="truncate text-[13px]">{item.label}</span>
                </span>

                <span className="flex shrink-0 items-center gap-1.5">
                  {item.chip && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground">
                      {item.chip}
                    </span>
                  )}
                  <ChevronRight
                    className="h-3.5 w-3.5 text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
