import { useQuery } from '@tanstack/react-query'
import { mobilesService } from '@/features/mobiles/services/mobiles.service'
import type { BudgetTier } from '@/features/mobiles/types/mobiles.types'

export function useMobiles() {
  return useQuery({
    queryKey: ['mobiles', 'all'],
    queryFn: () => mobilesService.getAll(),
  })
}

export function useMobileLaunchBanners() {
  return useQuery({
    queryKey: ['mobiles', 'launch-banners'],
    queryFn: () => mobilesService.getLaunchBanners(),
  })
}

export function useMobileBrands() {
  return useQuery({
    queryKey: ['mobiles', 'brands'],
    queryFn: () => mobilesService.getBrands(),
  })
}

export function useMobilesByBudget(tier: BudgetTier) {
  return useQuery({
    queryKey: ['mobiles', 'budget', tier],
    queryFn: () => mobilesService.getByBudget(tier),
  })
}
