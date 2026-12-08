import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'

interface StatTileProps {
  icon: LucideIcon
  label: string
  value: string | number
  to: string
}

export function StatTile({ icon: Icon, label, value, to }: StatTileProps) {
  return (
    <Link
      to={to}
      className="group flex min-w-[140px] flex-1 items-center gap-3 rounded-2xl border border-border/80 bg-bg/70 px-4 py-3 transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-primary/[0.05] focus-visible:outline-2 focus-visible:outline-primary"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold text-text tabular-nums">{value}</p>
        <p className="truncate text-[11px] font-medium text-text-muted">{label}</p>
      </div>
    </Link>
  )
}
