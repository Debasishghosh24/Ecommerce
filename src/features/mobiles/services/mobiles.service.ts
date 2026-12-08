import {
  MOBILE_BRANDS,
  MOBILE_LAUNCH_BANNERS,
  SAMPLE_MOBILES,
} from '@/features/mobiles/api/mobiles.mock'
import { getBudgetTier } from '@/features/mobiles/types/mobiles.types'
import type {
  BudgetTier,
  MobileBrandItem,
  MobileLaunchBanner,
  MobilePhone,
} from '@/features/mobiles/types/mobiles.types'

/**
 * Service layer for Mobiles category.
 * Swap SAMPLE_MOBILES with apiClient.get('/mobiles') when backend is connected.
 */
export const mobilesService = {
  async getAll(): Promise<MobilePhone[]> {
    return Promise.resolve(SAMPLE_MOBILES)
  },

  async getLaunchBanners(): Promise<MobileLaunchBanner[]> {
    return Promise.resolve(MOBILE_LAUNCH_BANNERS)
  },

  async getBrands(): Promise<MobileBrandItem[]> {
    return Promise.resolve(MOBILE_BRANDS)
  },

  async getByBrand(brandSlug: string): Promise<MobilePhone[]> {
    const normalized = brandSlug.toLowerCase()
    return Promise.resolve(
      SAMPLE_MOBILES.filter(
        (m) => m.status === 'available' && m.brand.toLowerCase() === normalized
      )
    )
  },

  async getByBudget(tier: BudgetTier): Promise<MobilePhone[]> {
    return Promise.resolve(
      SAMPLE_MOBILES.filter(
        (m) => m.status === 'available' && !m.isFeatured && getBudgetTier(m.price) === tier
      )
    )
  },
}
