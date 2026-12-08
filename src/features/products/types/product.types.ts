export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price: number
  originalPrice?: number
  discountBadge?: string
  rating: number
  reviewCount: number
  category: string
  brand?: string
  image: string
  secondImage?: string
  stock: number
  featured: boolean
  isBestSeller?: boolean
  isNewArrival?: boolean
  isAlsoViewed?: boolean
  isSuggested?: boolean
}

export type ProductOptionKind = 'phone' | 'laptop' | 'clothing' | 'beauty' | 'default'

export interface ProductColorOption {
  id: string
  name: string
  swatch: string
  thumbnail: string
  images: string[]
  inStock: boolean
}

export interface ProductVariantOption {
  id: string
  label: string
  price: number
  mrp?: number
  stock: number
  emiMonthly?: number
}

export interface ProductOffer {
  badgeText: string
  title: string
  subtitle?: string
  details: string[]
}

export interface ProductSpecGroup {
  group: string
  items: { label: string; value: string }[]
}

export interface ProductReview {
  id: string
  author: string
  rating: number
  date: string
  title: string
  comment: string
  verified: boolean
  helpfulCount: number
}

export interface ProductDetail {
  id: string
  slug: string
  name: string
  brand?: string
  brandHref?: string
  category: string
  rawCategory?: string
  categoryHref: string
  description: string
  rating: number
  reviewCount: number
  shipping?: string
  warranty?: string
  returnPolicy?: string
  optionKind: ProductOptionKind
  variantHeading: string
  price: number
  mrp?: number
  stock: number
  colors: ProductColorOption[]
  variants: ProductVariantOption[]
  offer?: ProductOffer
  emi?: {
    monthlyAmount: number
    months: number
  }
  highlights: string[]
  specifications: ProductSpecGroup[]
  reviews: ProductReview[]
}
