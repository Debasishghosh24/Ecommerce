import { computeMrpINR, usdToINR } from '@/utils/currency'
import { apiRequest } from './apiClient'

const CACHE_TTL_MS = 5 * 60 * 1000

export const FALLBACK_PRODUCT_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480">
    <rect width="480" height="480" rx="24" fill="#F1EFEA"/>
    <rect x="140" y="140" width="200" height="200" rx="28" fill="#0B4F4A" opacity="0.1"/>
    <text x="240" y="246" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="18" font-weight="700" fill="#0B4F4A">MegaMart</text>
  </svg>`
)}`

export interface DummyJsonReview {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail?: string
}

export interface DummyJsonProduct {
  id: number
  title: string
  description?: string
  category: string
  price: number
  discountPercentage?: number
  rating?: number
  stock?: number
  tags?: string[]
  brand?: string
  sku?: string
  warrantyInformation?: string
  shippingInformation?: string
  availabilityStatus?: string
  reviews?: DummyJsonReview[]
  returnPolicy?: string
  images?: string[]
  thumbnail?: string
}

interface DummyJsonProductListResponse {
  products: DummyJsonProduct[]
  total: number
  skip: number
  limit: number
}

export interface MappedReview {
  id: string
  author: string
  rating: number
  date: string
  title: string
  comment: string
  verified: boolean
  helpfulCount: number
}

export interface MappedProduct {
  id: string
  numericId: number
  slug: string
  title: string
  name: string
  brand: string
  category: string
  description: string
  price: number
  mrp: number
  originalPrice: number
  discountPercent: number
  discountBadge?: string
  rating: number
  reviewCount: number
  stock: number
  inStock: boolean
  images: string[]
  thumbnail: string
  image: string
  secondImage?: string
  tags: string[]
  shipping: string
  warranty: string
  returnPolicy: string
  reviews: MappedReview[]
  featured: boolean
}

export interface PaginatedProductsResult {
  products: MappedProduct[]
  total: number
  skip: number
  limit: number
}

interface CacheEntry<T> {
  value: T
  expiresAt: number
}

const responseCache = new Map<string, CacheEntry<unknown>>()
const inFlightRequests = new Map<string, Promise<unknown>>()

async function cachedGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const now = Date.now()
  const hit = responseCache.get(path)
  if (hit && hit.expiresAt > now) {
    return hit.value as T
  }

  const existing = inFlightRequests.get(path)
  if (existing) {
    return existing as Promise<T>
  }

  const promise = apiRequest<T>(path, { signal })
    .then((data) => {
      responseCache.set(path, { value: data, expiresAt: Date.now() + CACHE_TTL_MS })
      return data
    })
    .finally(() => {
      inFlightRequests.delete(path)
    })

  inFlightRequests.set(path, promise)
  return promise
}

function formatReviewDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export function mapProduct(apiProduct: DummyJsonProduct): MappedProduct {
  const priceINR = usdToINR(apiProduct.price)
  const discountPercent = Math.max(0, Math.round(apiProduct.discountPercentage ?? 0))
  const mrpINR = computeMrpINR(priceINR, apiProduct.discountPercentage)
  const thumbnail = apiProduct.thumbnail || apiProduct.images?.[0] || FALLBACK_PRODUCT_IMAGE
  const rawImages = Array.from(
    new Set([thumbnail, ...(apiProduct.images ?? [])].filter(Boolean))
  )
  const images = rawImages.length > 0 ? rawImages : [FALLBACK_PRODUCT_IMAGE]
  const stock = typeof apiProduct.stock === 'number' ? apiProduct.stock : 0
  const reviews: MappedReview[] = (apiProduct.reviews ?? []).map((rev, idx) => ({
    id: `rev-${apiProduct.id}-${idx}`,
    author: rev.reviewerName || 'Verified Buyer',
    rating: rev.rating || 5,
    date: formatReviewDate(rev.date),
    title: rev.rating >= 4 ? 'Verified MegaMart Review' : 'Customer Feedback',
    comment: rev.comment || '',
    verified: true,
    helpfulCount: Math.max(1, 12 - idx * 3),
  }))

  return {
    id: String(apiProduct.id),
    numericId: apiProduct.id,
    slug: String(apiProduct.id),
    title: apiProduct.title || 'MegaMart Product',
    name: apiProduct.title || 'MegaMart Product',
    brand: apiProduct.brand || 'MegaMart',
    category: apiProduct.category || 'general',
    description:
      apiProduct.description || 'Quality product available with doorstep delivery on MegaMart.',
    price: priceINR,
    mrp: mrpINR,
    originalPrice: mrpINR,
    discountPercent,
    discountBadge: discountPercent > 0 ? `Save ${discountPercent}%` : undefined,
    rating: Number((apiProduct.rating ?? 4.5).toFixed(1)),
    reviewCount: reviews.length > 0 ? reviews.length * 42 : 48,
    stock,
    inStock: stock > 0,
    images,
    thumbnail,
    image: thumbnail,
    secondImage: images[1],
    tags: apiProduct.tags ?? [],
    shipping: apiProduct.shippingInformation || 'Ships within 24 hours',
    warranty: apiProduct.warrantyInformation || '1 Year Brand Warranty',
    returnPolicy: apiProduct.returnPolicy || '7 Days Easy Return Policy',
    reviews,
    featured: discountPercent >= 12 || (apiProduct.rating ?? 0) >= 4.5,
  }
}

export async function getProducts(
  options: {
    limit?: number
    skip?: number
    sortBy?: 'price' | 'rating' | 'discountPercentage' | 'title'
    order?: 'asc' | 'desc'
    signal?: AbortSignal
  } = {}
): Promise<PaginatedProductsResult> {
  const params = new URLSearchParams()
  params.set('limit', String(options.limit ?? 30))
  params.set('skip', String(options.skip ?? 0))
  if (options.sortBy) params.set('sortBy', options.sortBy)
  if (options.order) params.set('order', options.order)

  const data = await cachedGet<DummyJsonProductListResponse>(
    `/products?${params.toString()}`,
    options.signal
  )

  return {
    products: data.products.map(mapProduct),
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  }
}

export async function getProductById(
  id: string | number,
  signal?: AbortSignal
): Promise<MappedProduct> {
  const data = await cachedGet<DummyJsonProduct>(`/products/${id}`, signal)
  return mapProduct(data)
}

export async function searchProducts(
  q: string,
  options: { limit?: number; skip?: number; signal?: AbortSignal } = {}
): Promise<PaginatedProductsResult> {
  const params = new URLSearchParams()
  params.set('q', q.trim())
  if (options.limit !== undefined) params.set('limit', String(options.limit))
  if (options.skip !== undefined) params.set('skip', String(options.skip))

  const data = await cachedGet<DummyJsonProductListResponse>(
    `/products/search?${params.toString()}`,
    options.signal
  )

  return {
    products: data.products.map(mapProduct),
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  }
}

export async function getCategories(signal?: AbortSignal): Promise<string[]> {
  return cachedGet<string[]>('/products/category-list', signal)
}

export async function getProductsByCategory(
  slug: string,
  options: {
    limit?: number
    skip?: number
    sortBy?: 'price' | 'rating' | 'discountPercentage' | 'title'
    order?: 'asc' | 'desc'
    signal?: AbortSignal
  } = {}
): Promise<PaginatedProductsResult> {
  const params = new URLSearchParams()
  params.set('limit', String(options.limit ?? 30))
  params.set('skip', String(options.skip ?? 0))
  if (options.sortBy) params.set('sortBy', options.sortBy)
  if (options.order) params.set('order', options.order)

  const data = await cachedGet<DummyJsonProductListResponse>(
    `/products/category/${encodeURIComponent(slug)}?${params.toString()}`,
    options.signal
  )

  return {
    products: data.products.map(mapProduct),
    total: data.total,
    skip: data.skip,
    limit: data.limit,
  }
}

export async function getProductsByCategorySlugs(
  slugs: string[],
  options: {
    limit?: number
    skip?: number
    sort?: 'relevance' | 'price-asc' | 'price-desc' | 'rating'
    signal?: AbortSignal
  } = {}
): Promise<PaginatedProductsResult> {
  if (slugs.length === 0) {
    return { products: [], total: 0, skip: 0, limit: options.limit ?? 20 }
  }

  const responses = await Promise.all(
    slugs.map((slug) =>
      getProductsByCategory(slug, { limit: 50, skip: 0, signal: options.signal })
    )
  )

  const merged = responses.flatMap((res) => res.products)
  const deduped = Array.from(
    new Map(merged.map((item) => [item.id, item])).values()
  )

  const sorted = [...deduped]
  if (options.sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price)
  } else if (options.sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price)
  } else if (options.sort === 'rating') {
    sorted.sort((a, b) => b.rating - a.rating)
  }

  const skip = options.skip ?? 0
  const limit = options.limit ?? 20
  return {
    products: sorted.slice(skip, skip + limit),
    total: sorted.length,
    skip,
    limit,
  }
}
