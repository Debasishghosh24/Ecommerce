import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  fetchUserProfile,
  getDisplayName,
} from '@/features/account/services/account.service'
import {
  authService,
  type LoginCredentials,
  type SignupPayload,
} from '../services/auth.service'
import { AuthContext, type AuthModalMode } from './authContextObject'

const SESSION_DISMISSED_KEY = 'megamart_auth_modal_dismissed'

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('signup')
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const pendingActionRef = useRef<(() => void) | null>(null)
  const triggerElementRef = useRef<HTMLElement | null>(null)

  const sessionQuery = useQuery({
    queryKey: ['auth', 'session'],
    queryFn: fetchUserProfile,
  })

  useEffect(() => {
    if (!toastMessage) return
    const timer = window.setTimeout(() => setToastMessage(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
  }, [])

  const dismissToast = useCallback(() => {
    setToastMessage(null)
  }, [])

  const openAuthModal = useCallback(
    (mode: AuthModalMode = 'signup', onSuccess?: () => void) => {
      if (document.activeElement instanceof HTMLElement) {
        triggerElementRef.current = document.activeElement
      }
      pendingActionRef.current = onSuccess ?? null
      setAuthModalMode(mode)
      setIsAuthModalOpen(true)
    },
    []
  )

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false)
    pendingActionRef.current = null
    try {
      sessionStorage.setItem(SESSION_DISMISSED_KEY, '1')
    } catch {
      // Ignore storage restrictions
    }
    const trigger = triggerElementRef.current
    triggerElementRef.current = null
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus())
    }
  }, [])

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const profile = await authService.login(credentials)
      await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
      setIsAuthModalOpen(false)
      setToastMessage(`Welcome to MegaMart, ${profile.firstName}!`)
      const callback = pendingActionRef.current
      pendingActionRef.current = null
      callback?.()
      return profile
    },
    [queryClient]
  )

  const signup = useCallback(
    async (payload: SignupPayload) => {
      const profile = await authService.signup(payload)
      await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
      setIsAuthModalOpen(false)
      setToastMessage(`Welcome to MegaMart, ${profile.firstName}!`)
      const callback = pendingActionRef.current
      pendingActionRef.current = null
      callback?.()
      return profile
    },
    [queryClient]
  )

  const logout = useCallback(async () => {
    await authService.logout()
    await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
  }, [queryClient])

  const user = sessionQuery.data ?? null

  return (
    <AuthContext.Provider
      value={{
        user,
        displayName: getDisplayName(user),
        isLoading: sessionQuery.isLoading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        signup,
        logout,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        setAuthModalMode,
        toastMessage,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
