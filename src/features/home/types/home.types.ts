export interface HeroCarouselSlide {
  id: string
  badge?: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaTo: string
  image: string
  bgClass: string
}

export interface CategoryItem {
  id: string
  name: string
  slug: string
  count: number
  image: string
}

export interface ShowcaseSlide {
  id: string
  badge: string
  titleLine1: string
  titleLine2: string
  subtitle: string
  ctaLabel: string
  ctaTo: string
  discountLabel: string
  image: string
}

export interface DealOfTheDayItem {
  id: string
  slug: string
  name: string
  description: string
  price: number
  originalPrice: number
  badge: string
  initialSeconds: number
  image: string
}
