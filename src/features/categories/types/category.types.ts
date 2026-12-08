export type CategoryBudgetTierId = 'budget' | 'midrange' | 'premium'

export interface CategoryBanner {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  priceLabel: string
  rating: number
  ctaLabel: string
  to: string
  image: string
  bgClass: string
}

export interface CategoryFilterItem {
  name: string
  slug: string
  image: string
}

export interface CategoryBudgetRange {
  id: CategoryBudgetTierId
  label: string
  range: string
  min?: number
  max?: number
}

export interface CategoryProduct {
  id: string
  slug: string
  name: string
  brand: string
  category: string
  subType: string
  subtitle?: string
  price: number
  mrp: number
  rating: number
  reviewCount: number
  stock: number
  images: string[]
  status: 'available' | 'upcoming'
  isFeatured?: boolean
  confirmedLaunchDate?: string
  expectedWindow?: string
  optionKind?: 'phone' | 'laptop' | 'clothing' | 'beauty' | 'default'
}

export interface CategoryConfig {
  slug: string
  title: string
  banners: CategoryBanner[]
  filterTitle: string
  filterSubtitle: string
  filterByField: 'brand' | 'subType'
  filterItems: CategoryFilterItem[]
  featuredTitle: string
  featuredSubtitle: string
  upcomingTitle: string
  upcomingSubtitle: string
  budgetTitle: string
  budgetSubtitle: string
  budgetRanges: [CategoryBudgetRange, CategoryBudgetRange, CategoryBudgetRange]
  viewAllTo: string
  products: CategoryProduct[]
}

export function getCategoryDiscountPercent(mrp: number, price: number): number {
  if (mrp <= 0 || price >= mrp) return 0
  return Math.round(((mrp - price) / mrp) * 100)
}

export function matchesBudgetRange(
  price: number,
  range: CategoryBudgetRange
): boolean {
  if (range.min !== undefined && price < range.min) return false
  if (range.max !== undefined && price > range.max) return false
  return true
}
