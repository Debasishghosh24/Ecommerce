import { motion, useReducedMotion } from 'motion/react'
import type { UserProfile } from '../../types/account.types'

interface CompletenessRingProps {
  user: UserProfile
}

function getProfileCompleteness(user: UserProfile): {
  percent: number
  hint: string
} {
  const checks = [
    { filled: user.firstName.trim().length >= 2, label: 'first name' },
    { filled: user.lastName.trim().length >= 1, label: 'last name' },
    { filled: Boolean(user.gender), label: 'gender' },
    { filled: Boolean(user.dob), label: 'birthday' },
    { filled: user.emailVerified, label: 'verified email' },
    { filled: /^[6-9]\d{9}$/.test(user.phone), label: 'mobile number' },
  ]

  const completed = checks.filter((c) => c.filled).length
  const percent = Math.round((completed / checks.length) * 100)
  const firstMissing = checks.find((c) => !c.filled)

  return {
    percent,
    hint: firstMissing
      ? `Add your ${firstMissing.label} to reach 100%`
      : 'Your profile is 100% complete',
  }
}

export function CompletenessRing({ user }: CompletenessRingProps) {
  const reduceMotion = useReducedMotion()
  const { percent, hint } = getProfileCompleteness(user)

  const size = 76
  const stroke = 6
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const targetOffset = circumference - (percent / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-1.5 text-center md:items-end md:text-right">
      <div className="relative flex h-[76px] w-[76px] items-center justify-center">
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            className="text-border"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={
              reduceMotion
                ? { strokeDashoffset: targetOffset }
                : { strokeDashoffset: circumference }
            }
            animate={{ strokeDashoffset: targetOffset }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-primary"
          />
        </svg>
        <span className="absolute text-sm font-bold text-text tabular-nums">
          {percent}%
        </span>
      </div>
      <p className="max-w-[165px] text-[11px] leading-snug text-text-muted">{hint}</p>
    </div>
  )
}
