import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemeMode = 'light' | 'dark'

interface UIState {
  theme: ThemeMode
  isCartOpen: boolean
  isAdminSidebarOpen: boolean
  isDealsFilterSheetOpen: boolean
  isMobileDrawerOpen: boolean
  isMobileSearchOpen: boolean
  isAccountSheetOpen: boolean
  toggleTheme: () => void
  setTheme: (theme: ThemeMode) => void
  setCartOpen: (open: boolean) => void
  toggleAdminSidebar: () => void
  setAdminSidebarOpen: (open: boolean) => void
  setDealsFilterSheetOpen: (open: boolean) => void
  setMobileDrawerOpen: (open: boolean) => void
  setMobileSearchOpen: (open: boolean) => void
  setAccountSheetOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'light',
      isCartOpen: false,
      isAdminSidebarOpen: false,
      isDealsFilterSheetOpen: false,
      isMobileDrawerOpen: false,
      isMobileSearchOpen: false,
      isAccountSheetOpen: false,
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setTheme: (theme) => set({ theme }),
      setCartOpen: (isCartOpen) => set({ isCartOpen }),
      toggleAdminSidebar: () =>
        set((state) => ({ isAdminSidebarOpen: !state.isAdminSidebarOpen })),
      setAdminSidebarOpen: (isAdminSidebarOpen) => set({ isAdminSidebarOpen }),
      setDealsFilterSheetOpen: (isDealsFilterSheetOpen) => set({ isDealsFilterSheetOpen }),
      setMobileDrawerOpen: (isMobileDrawerOpen) => set({ isMobileDrawerOpen }),
      setMobileSearchOpen: (isMobileSearchOpen) => set({ isMobileSearchOpen }),
      setAccountSheetOpen: (isAccountSheetOpen) => set({ isAccountSheetOpen }),
    }),
    {
      name: 'atelier-ui-storage',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
)
