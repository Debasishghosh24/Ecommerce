import { useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/utils/cn'

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
  prefixNode?: ReactNode
  rightNode?: ReactNode
}

export function FloatingInput({
  label,
  error,
  hint,
  prefixNode,
  rightNode,
  id,
  value = '',
  className,
  onFocus,
  onBlur,
  ...props
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false)
  const inputId = id ?? `profile-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  const hasValue = String(value).length > 0 || props.type === 'date'
  const floated = focused || hasValue

  return (
    <div className="space-y-1.5">
      <div
        className={cn(
          'relative flex h-14 items-center overflow-hidden rounded-2xl border bg-surface transition-all',
          error
            ? 'border-danger ring-[3px] ring-danger/15'
            : focused
              ? 'border-primary ring-[3px] ring-primary/15'
              : 'border-border hover:border-text-muted/60',
          className
        )}
      >
        {prefixNode && (
          <div className="flex h-full shrink-0 items-center border-r border-border bg-bg px-3.5">
            {prefixNode}
          </div>
        )}

        <div className="relative flex h-full flex-1 items-center">
          <label
            htmlFor={inputId}
            className={cn(
              'pointer-events-none absolute left-4 transition-all duration-150',
              floated
                ? 'top-2 text-[10px] font-semibold uppercase tracking-wider text-primary'
                : 'top-1/2 -translate-y-1/2 text-sm text-text-muted'
            )}
          >
            {label}
          </label>

          <input
            id={inputId}
            value={value}
            aria-invalid={Boolean(error)}
            onFocus={(e) => {
              setFocused(true)
              onFocus?.(e)
            }}
            onBlur={(e) => {
              setFocused(false)
              onBlur?.(e)
            }}
            className="h-full w-full bg-transparent px-4 pt-4 text-sm font-medium text-text focus:outline-none"
            {...props}
          />
        </div>

        {rightNode && <div className="shrink-0 pr-3.5">{rightNode}</div>}
      </div>

      {error ? (
        <p
          role="alert"
          aria-live="polite"
          className="flex items-center gap-1.5 text-xs font-medium text-danger"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-text-muted">{hint}</p>
      ) : null}
    </div>
  )
}
