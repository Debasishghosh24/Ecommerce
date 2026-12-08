import { useAuthContext } from '../context/authContextObject'

export function useAuth() {
  const {
    user,
    displayName,
    isLoading,
    isAuthenticated,
    isAdmin,
    login,
    signup,
    logout,
    openAuthModal,
    closeAuthModal,
  } = useAuthContext()

  return {
    user,
    displayName,
    isLoading,
    isAuthenticated,
    isAdmin,
    login,
    signup,
    logout,
    openAuthModal,
    closeAuthModal,
  }
}
