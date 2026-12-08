/**
 * Versioned localStorage persistence helpers for user data
 * (cart, wishlist, addresses, orders, coupons, accounts, profile).
 * Replaceable with a real backend (Supabase/Firebase/REST) later.
 */
export const LOCAL_DB_KEYS = {
  cart: 'megamart:v1:cart',
  wishlist: 'megamart:v1:wishlist',
  addresses: 'megamart:v1:addresses',
  orders: 'megamart:v1:orders',
  coupons: 'megamart:v1:coupons',
  accounts: 'megamart:v1:accounts',
  profile: 'megamart:v1:profile',
  token: 'auth_token',
} as const

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore quota / private mode storage failures
  }
}

export function removeLocal(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // Ignore storage failures
  }
}
