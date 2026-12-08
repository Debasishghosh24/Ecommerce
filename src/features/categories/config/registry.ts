import { BEAUTY_CATEGORY_CONFIG } from './beauty.config'
import { ELECTRONICS_CATEGORY_CONFIG } from './electronics.config'
import { FASHION_CATEGORY_CONFIG } from './fashion.config'
import { HOME_LIVING_CATEGORY_CONFIG } from './homeLiving.config'
import { MOBILES_CATEGORY_CONFIG } from './mobiles.config'
import { SPORTS_CATEGORY_CONFIG } from './sports.config'
import type { CategoryConfig } from '../types/category.types'

export const CATEGORY_CONFIGS: Record<string, CategoryConfig> = {
  mobiles: MOBILES_CATEGORY_CONFIG,
  electronics: ELECTRONICS_CATEGORY_CONFIG,
  fashion: FASHION_CATEGORY_CONFIG,
  'home-living': HOME_LIVING_CATEGORY_CONFIG,
  beauty: BEAUTY_CATEGORY_CONFIG,
  sports: SPORTS_CATEGORY_CONFIG,
}

export function getCategoryConfig(slug: string): CategoryConfig | undefined {
  return CATEGORY_CONFIGS[slug.toLowerCase()]
}
