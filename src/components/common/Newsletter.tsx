import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '@/components/ui'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className="bg-accent text-accent-foreground">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h3 className="font-display text-lg font-bold sm:text-xl">
            Get weekly harvest updates &amp; member offers
          </h3>
          <p className="text-xs opacity-85 sm:text-sm">
            {subscribed
              ? 'Thank you for subscribing to our weekly market dispatch.'
              : 'Join 12,000+ shoppers receiving fresh seasonal picks every Friday.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address for newsletter"
            className="h-11 flex-1 rounded-md bg-white px-3.5 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none sm:h-10 sm:text-sm"
          />
          <Button type="submit" variant="primary" size="md" className="min-h-[44px] sm:min-h-0">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  )
}
