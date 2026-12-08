import { BestSellingProducts } from '@/features/home/components/BestSellingProducts'
import { DailyEssentialsBanners } from '@/features/home/components/DailyEssentialsBanners'
import { DealOfTheDay } from '@/features/home/components/DealOfTheDay'
import { EverydayEssentials } from '@/features/home/components/EverydayEssentials'
import { HeroSection } from '@/features/home/components/HeroSection'
import { PeopleAlsoViewed } from '@/features/home/components/PeopleAlsoViewed'
import { PromoCollection } from '@/features/home/components/PromoCollection'
import { QuickCategoryStrip } from '@/features/home/components/QuickCategoryStrip'
import { SuggestedForYou } from '@/features/home/components/SuggestedForYou'
import { TopShowcaseBanner } from '@/features/home/components/TopShowcaseBanner'

export default function HomePage() {
  return (
    <div className="space-y-12 pb-16">
      <TopShowcaseBanner />
      <QuickCategoryStrip />
      <DealOfTheDay />
      <SuggestedForYou />
      <PeopleAlsoViewed />
      <HeroSection />
      <BestSellingProducts />
      <PromoCollection />
      <DailyEssentialsBanners />
      <EverydayEssentials />
    </div>
  )
}
