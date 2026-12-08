import { useState } from 'react'
import { FloatingCard } from './FloatingCard'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1607082348824-0a96f2a6b9da?auto=format&fit=crop&w=1200&q=85'

const SHOPPER_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
]

const DEAL_THUMBS = [
  'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=120&q=80',
]

const CATEGORY_CHIPS = [
  { label: 'Mobiles', tag: 'Today', active: true },
  { label: 'Fashion', tag: 'New' },
  { label: 'Home', tag: 'Save' },
  { label: 'Beauty', tag: 'Glow' },
]

export function AuthShowcase() {
  const [imgLoaded, setImgLoaded] = useState(false)

  return (
    <div className="relative hidden h-full w-full overflow-hidden rounded-[32px] bg-gradient-to-br from-[#EFECE1] via-[#E8DEC0] to-[#D9C79E] md:block lg:rounded-[38px]">
      {/* Circular notch cut-out at top-right behind the CloseButton */}
      <div
        className="relative h-full w-full"
        style={{
          WebkitMaskImage:
            'radial-gradient(circle 36px at calc(100% - 26px) 26px, transparent 35px, black 36px)',
          maskImage:
            'radial-gradient(circle 36px at calc(100% - 26px) 26px, transparent 35px, black 36px)',
        }}
      >
        <img
          src={HERO_IMAGE}
          alt="Happy shoppers unboxing MegaMart packages"
          onLoad={() => setImgLoaded(true)}
          className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle warm overlay so floating cards stay crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/35 via-amber-900/10 to-amber-200/15"
        />

        {/* 1. Top-left Yellow Card + Dark translucent card peeking behind */}
        <div className="absolute top-7 left-7 z-10 w-[265px] lg:w-[290px]">
          <FloatingCard delay={0.3} duration={5.4}>
            <div className="relative">
              {/* Dark translucent card peeking behind */}
              <div className="absolute top-11 left-4 -right-3 rounded-[20px] bg-[var(--auth-dark-card)] px-4 pt-9 pb-3 text-white/90 backdrop-blur-md">
                <p className="text-[11px] font-medium tracking-wide text-white/85">
                  Free delivery unlocked
                </p>
              </div>

              {/* Yellow foreground card */}
              <div className="relative rounded-[20px] bg-[var(--auth-yellow)] px-4 py-3.5 text-[var(--auth-ink)] shadow-lg">
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 h-2 w-2 rounded-full bg-[var(--auth-ink)]"
                />
                <p className="text-sm font-medium">Order Confirmed</p>
                <p className="mt-0.5 text-[11px] text-[var(--auth-ink)]/75">
                  Arriving tomorrow, 10:00am-1:00pm
                </p>
              </div>
            </div>
          </FloatingCard>
        </div>

        {/* 2. Right-middle cluster of 3 overlapping customer avatars */}
        <div className="absolute top-[42%] right-7 z-10">
          <FloatingCard delay={1.1} duration={4.8}>
            <div className="flex flex-col items-end gap-2">
              <div className="flex -space-x-2.5">
                {SHOPPER_AVATARS.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-white/90 object-cover shadow-md"
                  />
                ))}
              </div>
              <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-[var(--auth-ink)] shadow-sm backdrop-blur-md">
                12k+ happy shoppers
              </span>
            </div>
          </FloatingCard>
        </div>

        {/* 3. Bottom-left White Card: Deal of the Day */}
        <div className="absolute bottom-28 left-7 z-10 w-[235px]">
          <FloatingCard delay={0.7} duration={5.8}>
            <div className="relative rounded-[22px] bg-white/95 p-4 text-[var(--auth-ink)] shadow-xl backdrop-blur-md">
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 h-2.5 w-2.5 rounded-full bg-[var(--auth-yellow)]"
              />
              <p className="text-sm font-medium">Deal of the Day</p>
              <p className="mt-0.5 text-[11px] text-[var(--auth-muted)]">
                Ends at 11:59pm
              </p>

              <div className="mt-3 flex items-center gap-2">
                {DEAL_THUMBS.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    className="h-9 w-9 rounded-full border border-black/10 object-cover"
                  />
                ))}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--auth-yellow)]/35 text-[11px] font-medium text-[var(--auth-ink)]">
                  +9
                </span>
              </div>
            </div>
          </FloatingCard>
        </div>

        {/* 4. Bottom frosted-glass category / flash-sale strip + diagonal-stripe block */}
        <div className="absolute inset-x-6 bottom-6 z-10">
          <FloatingCard delay={1.4} duration={6.0}>
            <div className="flex items-center justify-between gap-3 rounded-[22px] border border-white/25 bg-black/30 p-3 text-white backdrop-blur-md">
              <div className="flex flex-1 items-center justify-between gap-2 px-1">
                {CATEGORY_CHIPS.map((chip) => (
                  <div
                    key={chip.label}
                    className="flex flex-col items-center gap-1 text-center"
                  >
                    <span className="text-[10px] text-white/75">{chip.label}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
                      {chip.active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--auth-yellow)]" />
                      )}
                      {chip.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Diagonal-stripe decorative block on right */}
              <div
                aria-hidden="true"
                className="h-11 w-14 shrink-0 rounded-xl border border-white/25"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, rgba(255,255,255,0.22) 0px, rgba(255,255,255,0.22) 2px, transparent 2px, transparent 7px)',
                }}
              />
            </div>
          </FloatingCard>
        </div>
      </div>
    </div>
  )
}
