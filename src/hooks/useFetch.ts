import { useCallback, useEffect, useState, type DependencyList } from 'react'
import { ApiClientError } from '@/services/apiClient'

export interface UseFetchState<T> {
  data: T | undefined
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useFetch<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: DependencyList,
  enabled = true
): UseFetchState<T> {
  const [data, setData] = useState<T | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)

  const refetch = useCallback(() => {
    setNonce((n) => n + 1)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const controller = new AbortController()
    let active = true

    const run = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const result = await fetcher(controller.signal)
        if (!active) return
        setData(result)
      } catch (err: unknown) {
        if (!active) return
        if (err instanceof ApiClientError && err.isAborted) return
        if (err instanceof DOMException && err.name === 'AbortError') return
        const message =
          err instanceof ApiClientError
            ? err.message
            : 'Unable to load products right now. Please try again.'
        setError(message)
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void run()

    return () => {
      active = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, enabled, nonce])

  return { data, isLoading: enabled && isLoading, error, refetch }
}
