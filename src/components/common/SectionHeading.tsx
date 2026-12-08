import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/utils/cn'

export interface SectionHeadingProps {
  title: string
  subtitle?: string
  viewAllTo?: string
  viewAllLabel?: string
  align?: 'left' | 'center'
  rightSlot?: ReactNode
  className?: string
}

export function SectionHeading({
  title,
  subtitle,
  viewAllTo,
  viewAllLabel = 'View All',
  align = 'left',
  rightSlot,
  className,
}: SectionHeadingProps) {
  if (align === 'center') {
    return (
      <div className={cn('mb-6 text-center', className)}>
        <h2 className="font-display text-[clamp(1.2rem,3.5vw,1.5rem)] font-bold tracking-tight text-text">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-xs text-text-muted sm:text-sm">{subtitle}</p>}
      </div>
    )
  }

  return (
    <div className={cn('mb-5 flex flex-wrap items-end justify-between gap-3 sm:flex-nowrap sm:gap-4', className)}>
      <div className="min-w-0">
        <h2 className="font-display text-[clamp(1.2rem,3.5vw,1.5rem)] font-bold tracking-tight text-text">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-xs text-text-muted sm:text-sm">{subtitle}</p>}
      </div>
      {(rightSlot || viewAllTo) && (
        <div className="flex shrink-0 items-center gap-3">
          {viewAllTo && (
            <Link
              to={viewAllTo}
              className="text-xs font-semibold text-primary transition-colors hover:underline sm:text-sm"
            >
              {viewAllLabel}
            </Link>
          )}
          {rightSlot}
        </div>
      )}
    </div>
  )
}
