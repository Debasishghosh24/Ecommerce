import { Check, Sparkles, User, Users, type LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface RadioPillOption<T extends string> {
  value: T
  label: string
}

interface RadioPillsProps<T extends string> {
  label: string
  name: string
  options: Array<RadioPillOption<T>>
  value: T
  disabled?: boolean
  onChange: (value: T) => void
}

const OPTION_ICONS: Record<string, LucideIcon> = {
  male: User,
  female: Sparkles,
  other: Users,
}

export function RadioPills<T extends string>({
  label,
  name,
  options,
  value,
  disabled,
  onChange,
}: RadioPillsProps<T>) {
  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold text-text-muted">{label}</span>
      <div
        role="radiogroup"
        aria-label={label}
        className="flex flex-wrap gap-2.5"
      >
        {options.map((opt) => {
          const isSelected = opt.value === value
          const Icon = OPTION_ICONS[opt.value] ?? User

          return (
            <label
              key={opt.value}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-150',
                disabled ? 'cursor-not-allowed opacity-75' : 'cursor-pointer',
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                  : 'border-border bg-surface text-text-muted hover:border-primary/50 hover:text-text'
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={isSelected}
                disabled={disabled}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{opt.label}</span>
              {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            </label>
          )
        })}
      </div>
    </div>
  )
}
