export type DealDepartment =
  | 'Mobiles'
  | 'Laptops'
  | 'Electronics'
  | 'Fashion'
  | 'Home & Living'
  | 'Groceries'
  | 'Beauty'
  | 'Sports'

export type DealSortOption = 'discount' | 'price-asc' | 'price-desc' | 'rating'

export interface TopDealProduct {
  id: string
  slug: string
  name: string
  brand: string
  department: DealDepartment
  price: number
  mrp: number
  rating: number
  reviewCount: number
  image: string
  secondImage: string
  deliveryText: string
}

export interface TopDealsFilterState {
  departments: DealDepartment[]
  brands: string[]
  minPrice: number
  maxPrice: number
  minDiscount: number
  sort: DealSortOption
}

export function getDiscountPercent(mrp: number, price: number): number {
  if (mrp <= 0 || price >= mrp) return 0
  return Math.round(((mrp - price) / mrp) * 100)
}
