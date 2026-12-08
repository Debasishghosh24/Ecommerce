import { useState, type InputHTMLAttributes } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/utils/cn'

interface PasswordInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  showStrengthHint?: boolean
  rightSlot?: React.ReactNode
}

function getStrengthHint(value: string): string | undefined {
  if (!value) return undefined
  if (value.length < 8) return `Use ${8 - value.length} more character${8 - value.length === 1 ? '' : 's'} (min 8)`
  const hasMix = /[A-Z]/.test(value) && /[0-9]/.test(value)
  return hasMix ? 'Strong password' : 'Good length — add a number or uppercase letter for extra strength'
}

export function PasswordInput({
  label,
  error,
  showStrengthHint = false,
  rightSlot,
  id,
  value = '',
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  const inputId = id ?? `auth-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  const hint = showStrengthHint ? getStrengthHint(String(value)) : undefined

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

      <div className="relative">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          value={value}
          aria-invalid={Boolean(error)}
          className={cn(
            'h-[46px] w-full rounded-full border-0 bg-[var(--auth-input-bg)] pr-12 pl-6 text-sm font-normal text-[var(--auth-ink)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)] backdrop-blur-xs transition-all placeholder:text-[var(--auth-muted)]/60 focus:bg-white/90 focus:outline-none md:h-[52px] md:text-[15px]',
            error
              ? 'ring-2 ring-red-400/75 focus:ring-red-500/80'
              : 'focus:ring-2 focus:ring-[var(--auth-ink)]/25',
            className
          )}
          {...props}
        />

        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute top-1/2 right-5 -translate-y-1/2 cursor-pointer rounded-full p-1.5 text-[var(--auth-muted)] transition-colors hover:text-[var(--auth-ink)]"
        >
          {visible ? (
            <Eye className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <EyeOff className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
      </div>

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
