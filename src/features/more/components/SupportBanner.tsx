import { Headset, LifeBuoy, Mail } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'

export function SupportBanner() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-[#073733] p-6 text-primary-foreground shadow-card sm:p-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-xs font-semibold text-accent backdrop-blur-xs">
            <Headset className="h-4 w-4" aria-hidden="true" />
            <span>24×7 Support Portal · Live Desk Mon–Sat, 9 AM – 8 PM IST</span>
          </div>

          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Need Help? We&apos;re Always Here!
          </h1>

          <p className="text-sm leading-relaxed text-white/85 sm:text-base">
            Your shopping experience matters to us. Our support team is here to assist
            you anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/help/contact"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-bold text-accent-foreground shadow-xs transition-colors hover:bg-accent-hover"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Contact Support</span>
          </Link>

          <Link
            to="/help/help-center"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
          >
            <LifeBuoy className="h-4 w-4" aria-hidden="true" />
            <span>Visit Help Center</span>
          </Link>
        </div>
      </div>
    </motion.section>
  )
}
