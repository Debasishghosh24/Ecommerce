import { useRef } from 'react'
import { Camera, CheckCircle2, Coins, Heart, Package } from 'lucide-react'
import { getDisplayName, getSavedOrders } from '../../services/account.service'
import type { UserProfile } from '../../types/account.types'
import { useWishlistStore } from '@/store/wishlistStore'
import { CompletenessRing } from './CompletenessRing'
import { StatTile } from './StatTile'

interface ProfileHeroProps {
  user: UserProfile
  onAvatarChange: (dataUrl: string) => void
}

export function ProfileHero({ user, onAvatarChange }: ProfileHeroProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const wishlistCount = useWishlistStore((state) => state.ids.length)
  const ordersCount = getSavedOrders().length
  const displayName = getDisplayName(user)

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAvatarChange(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-card">
      {/* Soft gradient cover (~140px) */}
      <div className="relative h-[136px] bg-gradient-to-br from-primary via-primary to-primary-hover">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-accent/20 blur-2xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 left-16 h-36 w-36 rounded-full bg-white/10 blur-xl"
        />
      </div>

      {/* Identity + Completeness Ring */}
      <div className="px-5 pb-5 sm:px-7 sm:pb-6">
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row md:items-end">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:text-left">
            {/* Overlapping 96px Avatar */}
            <div className="relative -mt-12 shrink-0">
              <img
                src={user.avatar}
                alt={displayName}
                className="h-24 w-24 rounded-full bg-surface object-cover shadow-lg ring-4 ring-surface"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFilePick}
                className="sr-only"
                aria-label="Upload profile photo"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Change profile photo"
                className="absolute right-0 bottom-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-primary shadow-md transition-transform hover:scale-105 hover:bg-primary hover:text-primary-foreground"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-1.5 pt-1">
              <h1 className="font-display text-xl font-bold text-text sm:text-2xl">
                {displayName}
              </h1>
              <p className="text-xs text-text-muted wrap-anywhere sm:text-sm">{user.email}</p>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5 md:justify-start">
                <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                  Member since {user.memberSince ?? 'December 2026'}
                </span>
                {user.emailVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/35 px-2.5 py-0.5 text-[11px] font-bold text-accent-foreground">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          </div>

          <CompletenessRing user={user} />
        </div>

        {/* 3 Mini Stat Tiles */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <StatTile
            icon={Package}
            label="Orders"
            value={ordersCount}
            to="/account/orders"
          />
          <StatTile
            icon={Heart}
            label="Wishlist items"
            value={wishlistCount}
            to="/wishlist"
          />
          <StatTile
            icon={Coins}
            label="Supercoins"
            value={120}
            to="/account/supercoin"
          />
        </div>
      </div>
    </section>
  )
}
