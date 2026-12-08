import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  prefixText?: string
  badge?: React.ReactNode
}

export function FormField({
  label,
  error,
  prefixText,
  badge,
  disabled,
  id,
  className,
  ...props
}: FormFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-xs font-semibold text-text-muted"
        >
          {label}
        </label>
        {badge}
      </div>

      <div
        className={cn(
          'flex h-11 items-center overflow-hidden rounded-xl border bg-surface transition-colors',
          disabled
            ? 'border-border/70 bg-surface-muted/60 text-text-muted'
            : error
              ? 'border-danger focus-within:ring-2 focus-within:ring-danger/20'
              : 'border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15',
          className
        )}
      >
        {prefixText && (
          <span className="flex h-full items-center border-r border-border/70 bg-surface-muted/50 px-3 text-xs font-semibold text-text-muted">
            {prefixText}
          </span>
        )}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className={cn(
            'h-full w-full bg-transparent px-3.5 text-sm text-text placeholder:text-text-muted/60 focus:outline-none',
            disabled && 'cursor-not-allowed text-text-muted'
          )}
          {...props}
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
