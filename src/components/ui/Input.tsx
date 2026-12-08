import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Input({
  label,
  error,
  helperText,
  id,
  className,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? messageId : undefined}
        className={cn(
          'h-10 w-full rounded-md border bg-surface px-3 text-sm text-text',
          'placeholder:text-text-muted transition-colors',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error ? 'border-danger' : 'border-border focus:border-accent',
          className
        )}
        {...props}
      />
      {(error || helperText) && (
        <p
          id={messageId}
          className={cn('text-xs', error ? 'text-danger' : 'text-text-muted')}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  )
}
