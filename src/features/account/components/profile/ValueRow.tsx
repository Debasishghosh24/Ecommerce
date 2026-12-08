import { Plus } from 'lucide-react'

interface ValueRowProps {
  label: string
  value?: string
  emptyPlaceholder?: string
  badge?: React.ReactNode
  onAddClick?: () => void
}

export function ValueRow({
  label,
  value,
  emptyPlaceholder,
  badge,
  onAddClick,
}: ValueRowProps) {
  const hasValue = Boolean(value && value.trim().length > 0)

  return (
    <div className="space-y-1 py-2.5">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-text-muted">{label}</span>
        {badge}
      </div>

      {hasValue ? (
        <p className="text-sm font-semibold text-text sm:text-[15px]">{value}</p>
      ) : onAddClick ? (
        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex cursor-pointer items-center gap-1 text-sm italic text-text-muted transition-colors hover:text-primary"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{emptyPlaceholder ?? `Add ${label.toLowerCase()}`}</span>
        </button>
      ) : (
        <p className="text-sm italic text-text-muted">
          {emptyPlaceholder ?? 'Not added yet'}
        </p>
      )}
    </div>
  )
}
