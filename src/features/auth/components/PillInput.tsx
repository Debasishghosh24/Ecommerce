import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface PillInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  hint?: string
  rightSlot?: React.ReactNode
}

export function PillInput({
  label,
  error,
  hint,
  rightSlot,
  id,
  className,
  ...props
}: PillInputProps) {
  const inputId = id ?? `auth-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between px-4">
        <label
          htmlFor={inputId}
          className="text-[13px] font-normal text-[var(--auth-muted)]"
        >
          {label}
        </label>
        {rightSlot}
      </div>

      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        className={cn(
          'h-[46px] w-full rounded-full border-0 bg-[var(--auth-input-bg)] px-6 text-sm font-normal text-[var(--auth-ink)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] backdrop-blur-xs transition-all placeholder:text-[var(--auth-muted)]/60 focus:bg-white/90 focus:outline-none md:h-[52px] md:text-[15px]',
          error
            ? 'ring-2 ring-red-400/75 focus:ring-red-500/80'
            : 'focus:ring-2 focus:ring-[var(--auth-ink)]/25',
          className
        )}
        {...props}
      />

      {error ? (
        <p role="alert" className="px-5 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p className="px-5 text-xs text-[var(--auth-muted)]">{hint}</p>
      ) : null}
    </div>
  )
}
