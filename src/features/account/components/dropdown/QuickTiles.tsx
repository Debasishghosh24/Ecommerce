import { Bell, Heart, MapPin, Package, type LucideIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'

interface QuickTileItem {
  label: string
  to: string
  icon: LucideIcon
  badgeCount?: number
}

const QUICK_TILES: QuickTileItem[] = [
  { label: 'Orders', to: '/account/orders', icon: Package },
  { label: 'Wishlist', to: '/wishlist', icon: Heart },
  { label: 'Saved Addresses', to: '/account/addresses', icon: MapPin },
  { label: 'Notifications', to: '/account/notifications', icon: Bell, badgeCount: 2 },
]

interface QuickTilesProps {
  onNavigate: () => void
}

export function QuickTiles({ onNavigate }: QuickTilesProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="grid grid-cols-2 gap-2">
      {QUICK_TILES.map((tile, idx) => {
        const Icon = tile.icon
        return (
          <motion.div
            key={tile.to}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.16,
              delay: reduceMotion ? 0 : idx * 0.02,
            }}
          >
            <Link
              to={tile.to}
              role="menuitem"
              onClick={onNavigate}
              className="group relative flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-border/70 bg-bg px-3 py-3 text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-primary/[0.07] focus-visible:outline-2 focus-visible:outline-primary"
            >
              {tile.badgeCount && tile.badgeCount > 0 && (
                <span className="absolute top-2 right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                  {tile.badgeCount}
                </span>
              )}
              <Icon
                className="h-4 w-4 text-text-muted transition-colors group-hover:text-primary"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-text transition-colors group-hover:text-primary">
                {tile.label}
              </span>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
