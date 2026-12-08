import {
  LOCAL_DB_KEYS,
  readLocal,
  writeLocal,
} from '@/services/localDb'
import type {
  ProfileUpdatePayload,
  SecurityPreferences,
  UserProfile,
} from '../types/account.types'

/**
 * Illustrated default avatar (inline data URI SVG) matching MegaMart's palette.
 */
export const DEFAULT_AVATAR_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="60" fill="#E6F2F0"/>
    <circle cx="60" cy="46" r="20" fill="#0B4F4A"/>
    <path d="M24 106c4-22 18-32 36-32s32 10 36 32" fill="#0B4F4A"/>
    <circle cx="92" cy="28" r="10" fill="#9AE642"/>
  </svg>`
)}`

export const DEFAULT_MOCK_USER: UserProfile = {
  id: 'user-1',
  firstName: 'Aarav',
  lastName: 'Sen',
  email: 'aarav.sen@megamart.in',
  emailVerified: true,
  phone: '9876543210',
  gender: 'male',
  dob: '1996-05-14',
  avatar: DEFAULT_AVATAR_SVG,
  giftCardBalance: 0,
  memberSince: 'December 2026',
  role: 'admin',
}

const PREFS_KEY = 'megamart:v1:preferences'

const DEFAULT_PREFERENCES: SecurityPreferences = {
  twoFactorEnabled: false,
  passwordLastChanged: '3 months ago',
  otherSessionsLoggedOut: false,
  orderUpdates: true,
  offersDeals: true,
  newsletter: false,
}

export function getSecurityPreferences(): SecurityPreferences {
  return readLocal<SecurityPreferences>(PREFS_KEY, DEFAULT_PREFERENCES)
}

export function saveSecurityPreferences(
  patch: Partial<SecurityPreferences>
): SecurityPreferences {
  const next = { ...getSecurityPreferences(), ...patch }
  writeLocal(PREFS_KEY, next)
  return next
}

export function cleanNameFromEmail(email: string): string {
  const prefix = email.split('@')[0] || ''
  const firstSegment = prefix.split(/[._-]+/)[0] || ''
  const lettersOnly = firstSegment.replace(/\d+/g, '').trim()
  if (!lettersOnly) return 'Shopper'
  return lettersOnly.charAt(0).toUpperCase() + lettersOnly.slice(1).toLowerCase()
}

export interface LocalOrderItem {
  productId: string
  name: string
  price: number
  image: string
  quantity: number
}

export interface LocalOrder {
  id: string
  date: string
  items: LocalOrderItem[]
  total: number
  status: 'Confirmed' | 'Dispatched' | 'Delivered'
  shippingAddress?: string
}

export interface SavedAddress {
  id: string
  label: string
  fullName: string
  phone: string
  line1: string
  city: string
  pincode: string
}

export interface SavedCoupon {
  code: string
  title: string
  discountText: string
  validUntil: string
}

const DEFAULT_COUPONS: SavedCoupon[] = [
  {
    code: 'WELCOME500',
    title: 'Welcome Offer',
    discountText: 'Flat ₹500 off on orders above ₹2,999',
    validUntil: '31 Dec 2026',
  },
  {
    code: 'MEGAMART10',
    title: 'MegaMart Rewards',
    discountText: 'Extra 10% instant savings on Electronics & Mobiles',
    validUntil: '31 Dec 2026',
  },
]

export function getStoredProfile(): UserProfile {
  const stored = readLocal<Partial<UserProfile> | null>(LOCAL_DB_KEYS.profile, null)
  if (!stored) return DEFAULT_MOCK_USER
  return { ...DEFAULT_MOCK_USER, ...stored }
}

export async function fetchUserProfile(): Promise<UserProfile | null> {
  const token = localStorage.getItem(LOCAL_DB_KEYS.token)
  if (!token) return null
  return getStoredProfile()
}

export async function updateUserProfile(
  patch: ProfileUpdatePayload
): Promise<UserProfile> {
  await new Promise((resolve) => window.setTimeout(resolve, 400))
  const current = getStoredProfile()
  const updated: UserProfile = {
    ...current,
    ...patch,
  }
  writeLocal(LOCAL_DB_KEYS.profile, updated)
  return updated
}

export function getDisplayName(user: Partial<UserProfile> | null | undefined): string {
  if (!user) return 'Guest'
  const full = `${user.firstName ?? ''} ${user.lastName ?? ''}`.trim()
  if (full) return full
  if (user.email && user.email.includes('@')) {
    return user.email.split('@')[0]
  }
  return 'Guest'
}

export function getSavedOrders(): LocalOrder[] {
  return readLocal<LocalOrder[]>(LOCAL_DB_KEYS.orders, [])
}

export function createLocalOrder(
  items: LocalOrderItem[],
  total: number,
  shippingAddress?: string
): LocalOrder {
  const existing = getSavedOrders()
  const order: LocalOrder = {
    id: `MM-${Date.now().toString().slice(-6)}`,
    date: new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }),
    items,
    total,
    status: 'Confirmed',
    shippingAddress,
  }
  writeLocal(LOCAL_DB_KEYS.orders, [order, ...existing])
  return order
}

export function getSavedAddresses(): SavedAddress[] {
  return readLocal<SavedAddress[]>(LOCAL_DB_KEYS.addresses, [])
}

export function saveLocalAddress(
  address: Omit<SavedAddress, 'id'>
): SavedAddress[] {
  const existing = getSavedAddresses()
  const next = [{ ...address, id: `addr-${Date.now()}` }, ...existing]
  writeLocal(LOCAL_DB_KEYS.addresses, next)
  return next
}

export function deleteLocalAddress(id: string): SavedAddress[] {
  const next = getSavedAddresses().filter((a) => a.id !== id)
  writeLocal(LOCAL_DB_KEYS.addresses, next)
  return next
}

export function getSavedCoupons(): SavedCoupon[] {
  return readLocal<SavedCoupon[]>(LOCAL_DB_KEYS.coupons, DEFAULT_COUPONS)
}
