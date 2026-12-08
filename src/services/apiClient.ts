const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://dummyjson.com'
).replace(/\/+$/, '')

const DEFAULT_TIMEOUT_MS = 10_000

export class ApiClientError extends Error {
  status?: number
  isAborted: boolean

  constructor(message: string, status?: number, isAborted = false) {
    super(message)
    this.name = 'ApiClientError'
    this.status = status
    this.isAborted = isAborted
  }
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
  headers?: Record<string, string>
  signal?: AbortSignal
  timeoutMs?: number
}

async function fetchWithTimeout(
  url: string,
  options: ApiRequestOptions
): Promise<Response> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS
  const controller = new AbortController()

  const onExternalAbort = () => controller.abort()
  if (options.signal) {
    if (options.signal.aborted) {
      controller.abort()
    } else {
      options.signal.addEventListener('abort', onExternalAbort, { once: true })
    }
  }

  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    return await fetch(url, {
      method: options.method ?? 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    })
  } finally {
    window.clearTimeout(timer)
    options.signal?.removeEventListener('abort', onExternalAbort)
  }
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const url = path.startsWith('http')
    ? path
    : `${API_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`

  let attempt = 0
  while (attempt < 2) {
    try {
      const response = await fetchWithTimeout(url, options)
      if (!response.ok) {
        throw new ApiClientError(
          response.status === 404
            ? 'We could not find what you were looking for.'
            : 'Unable to load products right now. Please try again.',
          response.status
        )
      }
      return (await response.json()) as T
    } catch (err) {
      if (options.signal?.aborted) {
        throw new ApiClientError('Request cancelled', undefined, true)
      }
      if (err instanceof ApiClientError) {
        throw err
      }
      // Retry once on transient network/timeout failure
      if (attempt === 0) {
        attempt += 1
        continue
      }
      throw new ApiClientError(
        'Connection timed out or network unavailable. Please check your connection and try again.'
      )
    }
  }

  throw new ApiClientError('Unable to complete request. Please try again.')
}
