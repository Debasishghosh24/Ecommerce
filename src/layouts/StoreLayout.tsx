import { Outlet } from 'react-router'
import { FeatureTicker } from '@/components/common/FeatureTicker'
import { Footer } from '@/components/common/Footer'
import { Header } from '@/components/common/Header'
import { MobileBottomNav } from '@/components/common/MobileBottomNav'
import { MobileDrawer } from '@/components/common/MobileDrawer'
import { MobileSearchOverlay } from '@/components/common/MobileSearchOverlay'
import { Navbar } from '@/components/common/Navbar'
import { Newsletter } from '@/components/common/Newsletter'
import { AuthModal } from '@/features/auth/components/AuthModal'

export function StoreLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <Header />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <FeatureTicker />
      <Newsletter />
      <Footer />
      <MobileDrawer />
      <MobileSearchOverlay />
      <MobileBottomNav />
      <AuthModal />
    </div>
  )
}
