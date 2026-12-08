import { Link } from 'react-router'
import type { UserProfile } from '@/features/account/types/account.types'
import { formatCurrency } from '@/utils/formatCurrency'

interface ProfileHeaderCardProps {
  user: UserProfile | null
  displayName: string
  onNavigate: () => void
}

export function ProfileHeaderCard({
  user,
  displayName,
  onNavigate,
}: ProfileHeaderCardProps) {
  const stats = [
    { label: 'Supercoins', value: '120', to: '/account/supercoin' },
    { label: 'Coupons', value: '3', to: '/account/coupons' },
    {
      label: 'Wallet',
      value: formatCurrency(user?.giftCardBalance ?? 0),
      to: '/account/payments',
    },
  ]

  return (
    <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-primary to-primary-hover p-4 text-primary-foreground shadow-sm">
      {/* Subtle decorative circles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-white/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 h-16 w-16 rounded-full bg-accent/15"
      />

      <div className="relative flex items-center gap-3">
        <div className="relative shrink-0">
          <img
            src={user?.avatar}
            alt={displayName}
            className="h-12 w-12 rounded-full border-2 border-white/30 bg-surface object-cover"
          />
          {/* Lime online dot */}
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-primary bg-accent"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-primary-foreground">
            {displayName}
          </p>
          <p className="truncate text-xs text-primary-foreground/75">
            {user?.email ?? ''}
          </p>
          <Link
            to="/account/profile"
            role="menuitem"
            onClick={onNavigate}
            className="mt-1.5 inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-accent"
          >
            View Profile
          </Link>
        </div>
      </div>

      {/* 3 Mini Stats Row */}
      <div className="relative mt-3.5 grid grid-cols-3 divide-x divide-white/15 rounded-xl bg-black/15 py-2 text-center backdrop-blur-xs">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.to}
            role="menuitem"
            onClick={onNavigate}
            className="px-1 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="block text-xs font-bold tabular-nums">{stat.value}</span>
            <span className="block text-[10px] text-primary-foreground/75">
              {stat.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
