import { createContext, useContext } from 'react'
import type { UserProfile } from '@/features/account/types/account.types'
import type { LoginCredentials, SignupPayload } from '../services/auth.service'

export type AuthModalMode = 'signup' | 'login'

export interface AuthContextValue {
  user: UserProfile | null
  displayName: string
  isLoading: boolean
  isAuthenticated: boolean
  isAdmin: boolean
  login: (credentials: LoginCredentials) => Promise<UserProfile>
  signup: (payload: SignupPayload) => Promise<UserProfile>
  logout: () => Promise<void>
  isAuthModalOpen: boolean
  authModalMode: AuthModalMode
  openAuthModal: (mode?: AuthModalMode, onSuccess?: () => void) => void
  closeAuthModal: () => void
  setAuthModalMode: (mode: AuthModalMode) => void
  toastMessage: string | null
  showToast: (message: string) => void
  dismissToast: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuthContext must be used inside AuthProvider')
  }
  return ctx
}
