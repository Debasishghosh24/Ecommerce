import type { ReactNode } from 'react'
import { AccountSidebar } from './AccountSidebar'

interface AccountLayoutProps {
  children: ReactNode
}

export function AccountLayout({ children }: AccountLayoutProps) {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-6 pb-20 sm:px-6 lg:py-8">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
        <AccountSidebar />
        <main className="min-w-0 space-y-6">{children}</main>
      </div>
    </div>
  )
}
