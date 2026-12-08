import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { FaqAccordion } from '@/features/more/components/FaqAccordion'
import { ServiceSectionGrid } from '@/features/more/components/ServiceSectionGrid'
import { SupportBanner } from '@/features/more/components/SupportBanner'
import { FAQ_ITEMS, MORE_SECTIONS } from '@/features/more/data/more.data'
import type { MoreCategoryId } from '@/features/more/types/more.types'
import { cn } from '@/utils/cn'

const FILTER_TABS: Array<{ id: 'all' | MoreCategoryId; label: string }> = [
  { id: 'all', label: 'All Services' },
  { id: 'support', label: 'Customer Support' },
  { id: 'shopping', label: 'My Shopping' },
  { id: 'payments', label: 'Payments & Offers' },
  { id: 'delivery', label: 'Delivery & Services' },
  { id: 'company', label: 'Company' },
  { id: 'account', label: 'Account' },
]

export default function MorePage() {
  const { isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'all' | MoreCategoryId>('all')

  const normalized = searchQuery.trim().toLowerCase()

  const filteredSections = useMemo(() => {
    return MORE_SECTIONS.filter((sec) => activeTab === 'all' || sec.id === activeTab)
      .map((sec) => {
        if (!normalized) return sec
        return {
          ...sec,
          items: sec.items.filter(
            (item) =>
              item.title.toLowerCase().includes(normalized) ||
              item.description.toLowerCase().includes(normalized) ||
              sec.title.toLowerCase().includes(normalized)
          ),
        }
      })
      .filter((sec) => sec.items.length > 0)
  }, [activeTab, normalized])

  const filteredFaqs = useMemo(() => {
    if (!normalized) return FAQ_ITEMS
    return FAQ_ITEMS.filter(
      (f) =>
        f.question.toLowerCase().includes(normalized) ||
        f.answer.toLowerCase().includes(normalized) ||
        f.category.toLowerCase().includes(normalized)
    )
  }, [normalized])

  const handleJumpToFaq = () => {
    const el = document.getElementById('faq-section')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mx-auto max-w-[1360px] space-y-10 px-4 py-6 pb-16 sm:px-6">
      {/* 8. Premium Support Banner */}
      <SupportBanner />

      {/* Search and filter support topics */}
      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search support topics, orders, returns, payments, policies..."
            aria-label="Search support topics and account services"
            className="h-11 w-full rounded-2xl border border-border bg-surface pr-10 pl-11 text-sm text-text shadow-card placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-text-muted hover:bg-surface-muted hover:text-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-surface text-text-muted hover:border-primary hover:text-primary'
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* All Service Sections */}
      {filteredSections.length === 0 && filteredFaqs.length === 0 ? (
        <div className="rounded-3xl border border-border bg-surface p-10 text-center shadow-card">
          <p className="text-sm font-medium text-text">
            No support topics matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setActiveTab('all')
            }}
            className="mt-3 cursor-pointer text-xs font-semibold text-primary hover:underline"
          >
            Reset search & filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredSections.map((section) => (
            <ServiceSectionGrid
              key={section.id}
              section={section}
              isAuthenticated={isAuthenticated}
              onJumpToFaq={handleJumpToFaq}
            />
          ))}
        </div>
      )}

      {/* Expandable FAQ Accordion */}
      <FaqAccordion items={filteredFaqs} />
    </div>
  )
}
