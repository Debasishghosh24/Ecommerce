import { useEffect, useState } from 'react'
import { Bell, Check } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button } from '@/components/ui'
import type { CategoryProduct } from '../types/category.types'

function getCountdownParts(targetIso: string, nowMs: number) {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs)
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const mins = Math.floor((diff % 3_600_000) / 60_000)
  const secs = Math.floor((diff % 60_000) / 1000)
  return { days, hours, mins, secs }
}

function UpcomingItemCard({
  product,
  nowMs,
  notified,
  onToggleNotify,
}: {
  product: CategoryProduct
  nowMs: number
  notified: boolean
  onToggleNotify: (id: string) => void
}) {
  const parts = product.confirmedLaunchDate
    ? getCountdownParts(product.confirmedLaunchDate, nowMs)
    : null

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl bg-[#0D1918] p-5 text-white shadow-card ring-1 ring-white/10">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
            {product.brand}
          </span>
          <span className="text-[11px] font-medium text-white/70">
            {product.expectedWindow ?? 'Launching Soon'}
          </span>
        </div>

        <div className="flex items-center justify-center rounded-xl bg-white/5 p-3">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-36 w-36 rounded-lg object-contain"
          />
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-white">{product.name}</h3>
          {product.subtitle && (
            <p className="mt-1 text-xs text-white/70">{product.subtitle}</p>
          )}
        </div>

        {parts ? (
          <div className="grid grid-cols-4 gap-1.5 text-center">
            {[
              { label: 'Days', val: parts.days },
              { label: 'Hrs', val: parts.hours },
              { label: 'Min', val: parts.mins },
              { label: 'Sec', val: parts.secs },
            ].map((u) => (
              <div key={u.label} className="rounded-lg bg-white/10 py-1.5">
                <span className="block text-sm font-bold text-accent">
                  {String(u.val).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-white/60">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-white/5 px-3 py-2 text-center text-[11px] text-white/70">
            Launch date to be announced
          </div>
        )}
      </div>

      <Button
        variant={notified ? 'accent' : 'outline'}
        size="sm"
        fullWidth
        onClick={() => onToggleNotify(product.id)}
        className={
          notified
            ? 'mt-4'
            : 'mt-4 border-white/25 text-white hover:bg-white/10 hover:text-white'
        }
      >
        {notified ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>Notification Enabled</span>
          </>
        ) : (
          <>
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span>Notify me</span>
          </>
        )}
      </Button>
    </article>
  )
}

interface CategoryUpcomingGridProps {
  title: string
  subtitle: string
  products: CategoryProduct[]
}

export function CategoryUpcomingGrid({
  title,
  subtitle,
  products,
}: CategoryUpcomingGridProps) {
  const reduceMotion = useReducedMotion()
  const [notifiedIds, setNotifiedIds] = useState<string[]>([])
  const [nowMs, setNowMs] = useState(() => Date.now())

  const upcoming = products.filter((p) => p.status === 'upcoming')
  const hasConfirmedLaunch = upcoming.some((p) => Boolean(p.confirmedLaunchDate))

  useEffect(() => {
    if (!hasConfirmedLaunch) return
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [hasConfirmedLaunch])

  if (upcoming.length === 0) return null

  const toggleNotify = (id: string) => {
    setNotifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading title={title} subtitle={subtitle} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {upcoming.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, delay: reduceMotion ? 0 : idx * 0.05 }}
          >
            <UpcomingItemCard
              product={item}
              nowMs={nowMs}
              notified={notifiedIds.includes(item.id)}
              onToggleNotify={toggleNotify}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
