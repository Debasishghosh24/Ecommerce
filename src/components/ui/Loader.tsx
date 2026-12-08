import { cn } from '@/utils/cn'

export type LoaderSize = 'sm' | 'md' | 'lg'

export interface LoaderProps {
  size?: LoaderSize
  label?: string
  fullScreen?: boolean
  className?: string
}

const sizeClasses: Record<LoaderSize, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-7 w-7 border-2',
  lg: 'h-10 w-10 border-[3px]',
}

export function Loader({
  size = 'md',
  label = 'Loading...',
  fullScreen = false,
  className,
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3 text-text-muted',
        fullScreen ? 'min-h-dvh w-full' : 'py-8',
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'animate-spin rounded-full border-accent border-t-transparent',
          sizeClasses[size]
        )}
      />
      {label && <span className="text-xs font-medium tracking-wide">{label}</span>}
    </div>
  )
}
