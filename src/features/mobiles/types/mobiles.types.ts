export type MobileStatus = 'available' | 'upcoming'

export type BudgetTier = 'budget' | 'midrange' | 'premium'

export interface MobilePhone {
  id: string
  slug: string
  brand: string
  model: string
  ram: string
  storage: string
  battery: string
  camera: string
  display: string
  price: number
  mrp: number
  rating: number
  reviewCount: number
  stock: number
  images: string[]
  status: MobileStatus
  isFeatured?: boolean
  /** Only populated when launch date is officially confirmed */
  confirmedLaunchDate?: string
  expectedWindow?: string
}

export interface MobileLaunchBanner {
  id: string
  brand: string
  title: string
  subtitle: string
  priceLabel: string
  rating: number
  ctaLabel: string
  to: string
  image: string
  bgClass: string
}

export interface MobileBrandItem {
  name: string
  slug: string
  image: string
}

export function getMobileDiscountPercent(mrp: number, price: number): number {
  if (mrp <= 0 || price >= mrp) return 0
  return Math.round(((mrp - price) / mrp) * 100)
}

export function getBudgetTier(price: number): BudgetTier {
  if (price < 15000) return 'budget'
  if (price <= 35000) return 'midrange'
  return 'premium'
}
