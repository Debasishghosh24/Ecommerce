import type { ReactNode } from 'react'
import { Loader2, Pencil, type LucideIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui'
import { cn } from '@/utils/cn'

interface SectionCardProps {
  icon: LucideIcon
  title: string
  subtitle: string
  index?: number
  isEditing?: boolean
  dimmed?: boolean
  canSave?: boolean
  isSaving?: boolean
  onEdit?: () => void
  onSave?: () => void
  onCancel?: () => void
  children: ReactNode
}

export function SectionCard({
  icon: Icon,
  title,
  subtitle,
  index = 0,
  isEditing = false,
  dimmed = false,
  canSave = false,
  isSaving = false,
  onEdit,
  onSave,
  onCancel,
  children,
}: SectionCardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: dimmed ? 0.6 : 1, y: 0 }}
      transition={{
        duration: 0.25,
        delay: reduceMotion ? 0 : index * 0.06,
      }}
      className={cn(
        'rounded-3xl border border-border/80 bg-surface p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover sm:p-6',
        dimmed && 'pointer-events-none select-none'
      )}
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-text sm:text-lg">
              {title}
            </h2>
            <p className="text-xs text-text-muted">{subtitle}</p>
          </div>
        </div>

        {onEdit && !isEditing && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Pencil className="h-3 w-3" aria-hidden="true" />
            <span>Edit</span>
          </button>
        )}

        {isEditing && onSave && onCancel && (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onCancel}
              className="rounded-full"
            >
              Cancel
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
              <span>Save</span>
            </Button>
          </div>
        )}
      </div>

      {children}
    </motion.section>
  )
}
