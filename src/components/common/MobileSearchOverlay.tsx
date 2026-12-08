import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowLeft, Clock, Search, Trash2, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, useNavigate } from 'react-router'
import { useSearchApiProducts } from '@/features/products/hooks/useProducts'
import { useDebounce } from '@/hooks/useDebounce'
import { FALLBACK_PRODUCT_IMAGE } from '@/services/productService'
import { useUIStore } from '@/store/uiStore'
import { formatINR } from '@/utils/currency'

const RECENT_KEY = 'megamart:v1:recent_searches'

function loadRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(0, 8) : []
  } catch {
    return []
  }
}

function saveRecentSearch(term: string) {
  const clean = term.trim()
  if (!clean) return
  try {
    const existing = loadRecentSearches().filter(
      (item) => item.toLowerCase() !== clean.toLowerCase()
    )
    const next = [clean, ...existing].slice(0, 8)
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
}

const quickTags = ['iPhone', 'Laptops', 'Sneakers', 'Sofa', 'Skincare', 'Headphones']

export function MobileSearchOverlay() {
  const isOpen = useUIStore((s) => s.isMobileSearchOpen)
  const setOpen = useUIStore((s) => s.setMobileSearchOpen)
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState<string[]>(() => loadRecentSearches())
  const inputRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()

  const debouncedQuery = useDebounce(query, 350)
  const { data: searchResult, isLoading: searchLoading } = useSearchApiProducts(
    debouncedQuery,
    8
  )
  const suggestions = searchResult?.products ?? []

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, setOpen])

  const submitQuery = (term: string) => {
    const trimmed = term.trim()
    if (trimmed) {
      saveRecentSearch(trimmed)
      setRecent(loadRecentSearches())
    }
    setOpen(false)
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/shop')
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    submitQuery(query)
  }

  const clearRecent = () => {
    try {
      localStorage.removeItem(RECENT_KEY)
    } catch {
      // ignore
    }
    setRecent([])
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search MegaMart"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="fixed inset-0 z-50 flex h-dvh flex-col bg-surface safe-pt safe-pb md:hidden"
        >
          {/* Sticky Top Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-b border-border bg-surface px-3 py-2.5"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close search"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-text transition-colors hover:bg-surface-muted"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="flex flex-1 items-center rounded-full border border-border bg-bg px-3">
              <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands..."
                aria-label="Search products and brands"
                className="h-11 w-full bg-transparent px-2.5 text-base text-text placeholder:text-text-muted focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  aria-label="Clear search query"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-muted hover:text-text"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="flex h-11 shrink-0 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground"
            >
              Go
            </button>
          </form>

          {/* Scrollable Results / Recent Searches */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {query.trim().length === 0 ? (
              <div className="space-y-6">
                {recent.length > 0 && (
                  <section>
                    <div className="mb-3 flex items-center justify-between">
                      <h2 className="text-xs font-semibold tracking-wider text-text-muted uppercase">
                        Recent Searches
                      </h2>
                      <button
                        type="button"
                        onClick={clearRecent}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-text-muted hover:text-danger"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Clear
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recent.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => submitQuery(term)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-border bg-bg px-3.5 py-1.5 text-sm text-text transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          <Clock className="h-3.5 w-3.5 text-text-muted" />
                          <span>{term}</span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                <section>
                  <h2 className="mb-3 text-xs font-semibold tracking-wider text-text-muted uppercase">
                    Trending Searches
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {quickTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => submitQuery(tag)}
                        className="inline-flex min-h-[40px] items-center rounded-full bg-surface-muted px-4 py-1.5 text-sm font-medium text-text transition-colors hover:bg-primary/10 hover:text-primary"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            ) : searchLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <div key={idx} className="h-14 animate-pulse rounded-2xl bg-surface-muted" />
                ))}
              </div>
            ) : suggestions.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-medium text-text">
                  No products found for &ldquo;{debouncedQuery}&rdquo;
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  Try another keyword or browse our categories.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
                  {suggestions.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/product/${item.id}`}
                        onClick={() => {
                          saveRecentSearch(query)
                          setOpen(false)
                        }}
                        className="flex min-h-[56px] items-center justify-between gap-3 px-3.5 py-2.5 transition-colors hover:bg-primary/[0.04]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={item.thumbnail}
                            alt={item.title}
                            width={44}
                            height={44}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_PRODUCT_IMAGE
                            }}
                            className="h-11 w-11 shrink-0 rounded-xl bg-surface-muted object-contain p-1"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-text">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-text-muted">{item.brand}</p>
                          </div>
                        </div>
                        <span className="shrink-0 text-sm font-bold text-primary tabular-nums">
                          {formatINR(item.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => submitQuery(query)}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                >
                  See all results for &ldquo;{query.trim()}&rdquo;
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
