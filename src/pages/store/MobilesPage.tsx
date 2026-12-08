import { useEffect } from 'react'
import { BrandGrid } from '@/features/mobiles/components/BrandGrid'
import { ComingSoon } from '@/features/mobiles/components/ComingSoon'
import { FeaturedPhones } from '@/features/mobiles/components/FeaturedPhones'
import { HeroCarousel } from '@/features/mobiles/components/HeroCarousel'
import { ShopByBudget } from '@/features/mobiles/components/ShopByBudget'
import {
  MOBILE_BRANDS,
  MOBILE_LAUNCH_BANNERS,
  SAMPLE_MOBILES,
} from '@/features/mobiles/api/mobiles.mock'

export default function MobilesPage() {
  useEffect(() => {
    if (!import.meta.env.DEV) return
    const urls = [
      ...MOBILE_LAUNCH_BANNERS.map((b) => b.image),
      ...MOBILE_BRANDS.map((b) => b.image),
      ...SAMPLE_MOBILES.flatMap((m) => m.images),
    ]
    const seen = new Set<string>()
    const duplicates = urls.filter((url) => {
      if (seen.has(url)) return true
      seen.add(url)
      return false
    })
    if (duplicates.length > 0) {
      console.warn('[MobilesPage] Duplicate image URLs detected:', duplicates)
    }
  }, [])

  return (
    <div className="space-y-12 py-6 pb-16">
      <HeroCarousel />
      <BrandGrid />
      <FeaturedPhones />
      <ComingSoon />
      <ShopByBudget />
    </div>
  )
}
