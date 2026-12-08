import { useEffect } from 'react'
import { useAuthContext } from '../context/authContextObject'

const SESSION_DISMISSED_KEY = 'megamart_auth_modal_dismissed'

export function useAuthModal() {
  const {
    isAuthModalOpen,
    authModalMode,
    openAuthModal,
    closeAuthModal,
    setAuthModalMode,
  } = useAuthContext()

  return {
    isOpen: isAuthModalOpen,
    mode: authModalMode,
    openAuthModal,
    closeAuthModal,
    setMode: setAuthModalMode,
  }
}

export function useAutoOpenAuthModal(delayMs = 2400) {
  const { isAuthenticated, isLoading, isAuthModalOpen, openAuthModal } =
    useAuthContext()

  useEffect(() => {
    if (isLoading || isAuthenticated || isAuthModalOpen) return
    try {
      if (sessionStorage.getItem(SESSION_DISMISSED_KEY) === '1') return
    } catch {
      // Ignore storage errors
    }

    const timer = window.setTimeout(() => {
      openAuthModal('signup')
    }, delayMs)

    return () => window.clearTimeout(timer)
  }, [isLoading, isAuthenticated, isAuthModalOpen, openAuthModal, delayMs])
}
