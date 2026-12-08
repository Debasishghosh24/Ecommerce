import { useEffect, useState } from 'react'
import { Bell, Check } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button } from '@/components/ui'
import { useMobiles } from '@/features/mobiles/hooks/useMobiles'
import type { MobilePhone } from '@/features/mobiles/types/mobiles.types'

function getCountdownParts(targetIso: string, nowMs: number) {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs)
  const days = Math.floor(diff / 86_400_000)
  const hours = Math.floor((diff % 86_400_000) / 3_600_000)
  const mins = Math.floor((diff % 3_600_000) / 60_000)
  const secs = Math.floor((diff % 60_000) / 1000)
  return { days, hours, mins, secs }
}

function UpcomingCard({
  phone,
  nowMs,
  notified,
  onToggleNotify,
}: {
  phone: MobilePhone
  nowMs: number
  notified: boolean
  onToggleNotify: (id: string) => void
}) {
  const parts = phone.confirmedLaunchDate
    ? getCountdownParts(phone.confirmedLaunchDate, nowMs)
    : null

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl bg-[#0D1918] p-5 text-white shadow-card ring-1 ring-white/10">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
            {phone.brand}
          </span>
          <span className="text-[11px] font-medium text-white/70">
            {phone.expectedWindow ?? 'Launching Soon'}
          </span>
        </div>

        <div className="flex items-center justify-center rounded-xl bg-white/5 p-3">
          <img
            src={phone.images[0]}
            alt={phone.model}
            loading="lazy"
            className="h-36 w-36 rounded-lg object-contain"
          />
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-white">{phone.model}</h3>
          <p className="mt-1 text-xs text-white/70">
            {phone.ram} • {phone.storage} • {phone.camera}
          </p>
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
            Official launch date to be announced
          </div>
        )}
      </div>

      <div className="pt-4">
        <Button
          variant={notified ? 'accent' : 'outline'}
          size="sm"
          fullWidth
          onClick={() => onToggleNotify(phone.id)}
          className={
            notified
              ? ''
              : 'border-white/20 bg-white/5 text-white hover:bg-white/15 hover:text-white'
          }
        >
          {notified ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Notified</span>
            </>
          ) : (
            <>
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Notify me</span>
            </>
          )}
        </Button>
      </div>
    </article>
  )
}

export function ComingSoon() {
  const { data: mobiles = [], isLoading } = useMobiles()
  const [notifiedIds, setNotifiedIds] = useState<string[]>([])
  const [nowMs, setNowMs] = useState(() => Date.now())
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const upcoming = mobiles.filter((m) => m.status === 'upcoming')

  const toggleNotify = (id: string) => {
    setNotifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6">
      <SectionHeading
        title="Coming Soon"
        subtitle="Upcoming smartphone launches — get notified the moment stock arrives"
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl bg-surface-muted" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((phone, index) => (
            <motion.div
              key={phone.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.3,
                delay: reduceMotion ? 0 : index * 0.05,
              }}
            >
              <UpcomingCard
                phone={phone}
                nowMs={nowMs}
                notified={notifiedIds.includes(phone.id)}
                onToggleNotify={toggleNotify}
              />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
