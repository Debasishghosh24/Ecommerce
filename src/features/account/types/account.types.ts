export type Gender = 'male' | 'female' | 'other'

export interface UserProfile {
  id: string
  firstName: string
  lastName: string
  email: string
  emailVerified: boolean
  phone: string
  gender: Gender
  dob: string
  avatar: string
  giftCardBalance: number
  memberSince?: string
  role: 'customer' | 'admin'
}

export interface ProfileUpdatePayload {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  gender?: Gender
  dob?: string
  avatar?: string
}

export interface SecurityPreferences {
  twoFactorEnabled: boolean
  passwordLastChanged: string
  otherSessionsLoggedOut: boolean
  orderUpdates: boolean
  offersDeals: boolean
  newsletter: boolean
}
