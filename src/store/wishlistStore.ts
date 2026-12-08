import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LOCAL_DB_KEYS } from '@/services/localDb'

export interface WishlistSnapshot {
  id: string
  slug: string
  name: string
  brand?: string
  category: string
  price: number
  originalPrice?: number
  rating?: number
  image: string
}

interface WishlistState {
  ids: string[]
  items: WishlistSnapshot[]
  toggleWishlist: (productId: string, snapshot?: WishlistSnapshot) => void
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      items: [],
      toggleWishlist: (productId, snapshot) =>
        set((state) => {
          const exists = state.ids.includes(productId)
          if (exists) {
            return {
              ids: state.ids.filter((id) => id !== productId),
              items: state.items.filter((item) => item.id !== productId),
            }
          }
          const nextItems =
            snapshot && !state.items.some((i) => i.id === productId)
              ? [...state.items, snapshot]
              : state.items
          return {
            ids: [...state.ids, productId],
            items: nextItems,
          }
        }),
      clearWishlist: () => set({ ids: [], items: [] }),
    }),
    {
      name: LOCAL_DB_KEYS.wishlist,
    }
  )
)
