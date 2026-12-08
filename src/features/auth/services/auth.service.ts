import {
  cleanNameFromEmail,
  DEFAULT_AVATAR_SVG,
  DEFAULT_MOCK_USER,
  getStoredProfile,
} from '@/features/account/services/account.service'
import type { Gender, UserProfile } from '@/features/account/types/account.types'
import { apiRequest } from '@/services/apiClient'
import {
  LOCAL_DB_KEYS,
  readLocal,
  removeLocal,
  writeLocal,
} from '@/services/localDb'

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupPayload {
  fullName: string
  email: string
  password: string
}

export interface SocialAuthResult {
  supported: boolean
  message: string
}

interface LocalAccountRecord {
  email: string
  password: string
  profile: UserProfile
}

interface DummyJsonLoginResponse {
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  gender?: string
  image?: string
  accessToken: string
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  const firstName = parts[0] ?? 'Shopper'
  const lastName = parts.slice(1).join(' ') || 'MegaMart'
  return { firstName, lastName }
}

function normalizeGender(raw?: string): Gender {
  if (raw === 'female') return 'female'
  if (raw === 'male') return 'male'
  return 'other'
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<UserProfile> {
    const identifier = credentials.email.trim()

    // 1. Check local accounts first
    const localAccounts = readLocal<LocalAccountRecord[]>(LOCAL_DB_KEYS.accounts, [])
    const matchedLocal = localAccounts.find(
      (acc) =>
        acc.email.toLowerCase() === identifier.toLowerCase() &&
        acc.password === credentials.password
    )

    if (matchedLocal) {
      localStorage.setItem(LOCAL_DB_KEYS.token, `mm-local-${Date.now()}`)
      writeLocal(LOCAL_DB_KEYS.profile, matchedLocal.profile)
      return matchedLocal.profile
    }

    // 2. Support DummyJSON demo user (username: emilys, password: emilyspass)
    if (
      (identifier.toLowerCase() === 'emilys' ||
        identifier.toLowerCase() === 'emily.johnson@x.dummyjson.com') &&
      credentials.password === 'emilyspass'
    ) {
      const data = await apiRequest<DummyJsonLoginResponse>('/auth/login', {
        method: 'POST',
        body: { username: 'emilys', password: credentials.password },
      })

      const profile: UserProfile = {
        ...DEFAULT_MOCK_USER,
        id: String(data.id),
        firstName: data.firstName || 'Emily',
        lastName: data.lastName || 'Johnson',
        email: data.email || 'emily.johnson@x.dummyjson.com',
        gender: normalizeGender(data.gender),
        avatar: data.image || DEFAULT_AVATAR_SVG,
        role: 'admin',
      }

      localStorage.setItem(LOCAL_DB_KEYS.token, data.accessToken)
      writeLocal(LOCAL_DB_KEYS.profile, profile)
      return profile
    }

    // 3. Fallback demo session for convenience
    await new Promise((resolve) => window.setTimeout(resolve, 350))
    const existing = getStoredProfile()
    const cleanEmail = identifier.includes('@')
      ? identifier
      : `${identifier}@megamart.in`
    const isSameEmail = existing.email.toLowerCase() === cleanEmail.toLowerCase()
    const profile: UserProfile = {
      ...existing,
      email: cleanEmail,
      firstName: isSameEmail ? existing.firstName : cleanNameFromEmail(cleanEmail),
      lastName: isSameEmail ? existing.lastName : '',
    }
    localStorage.setItem(LOCAL_DB_KEYS.token, `mm-token-${Date.now()}`)
    writeLocal(LOCAL_DB_KEYS.profile, profile)
    return profile
  },

  async signup(payload: SignupPayload): Promise<UserProfile> {
    await new Promise((resolve) => window.setTimeout(resolve, 400))
    const { firstName, lastName } = splitName(payload.fullName)
    const cleanEmail = payload.email.trim()
    const profile: UserProfile = {
      ...DEFAULT_MOCK_USER,
      id: `user-${Date.now()}`,
      firstName,
      lastName,
      email: cleanEmail,
      emailVerified: true,
      avatar: DEFAULT_AVATAR_SVG,
      role: 'admin',
    }

    const existingAccounts = readLocal<LocalAccountRecord[]>(LOCAL_DB_KEYS.accounts, [])
    const filtered = existingAccounts.filter(
      (acc) => acc.email.toLowerCase() !== cleanEmail.toLowerCase()
    )
    writeLocal(LOCAL_DB_KEYS.accounts, [
      ...filtered,
      { email: cleanEmail, password: payload.password, profile },
    ])

    localStorage.setItem(LOCAL_DB_KEYS.token, `mm-token-${Date.now()}`)
    writeLocal(LOCAL_DB_KEYS.profile, profile)
    return profile
  },

  async logout(): Promise<void> {
    removeLocal(LOCAL_DB_KEYS.token)
  },

  async loginWithGoogle(): Promise<SocialAuthResult> {
    // TODO: Connect Google OAuth provider
    return { supported: false, message: 'Coming soon' }
  },

  async loginWithApple(): Promise<SocialAuthResult> {
    // TODO: Connect Apple Sign-In provider
    return { supported: false, message: 'Coming soon' }
  },
}
