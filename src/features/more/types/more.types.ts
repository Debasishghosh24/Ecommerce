export type MoreCategoryId =
  | 'support'
  | 'shopping'
  | 'payments'
  | 'delivery'
  | 'company'
  | 'account'

export interface MoreServiceItem {
  id: string
  title: string
  description: string
  to: string
  iconName: string
  sectionId: MoreCategoryId
  requiresAuth?: boolean
  badge?: string
  actionType?: 'navigate' | 'faq' | 'live-chat'
}

export interface MoreSection {
  id: MoreCategoryId
  title: string
  subtitle: string
  items: MoreServiceItem[]
}

export interface FaqItem {
  id: string
  category: string
  question: string
  answer: string
}

export interface TopicPageDetail {
  slug: string
  title: string
  eyebrow: string
  summary: string
  requiresAuth?: boolean
  highlights: string[]
  steps?: string[]
  ctaLabel?: string
  ctaTo?: string
}
