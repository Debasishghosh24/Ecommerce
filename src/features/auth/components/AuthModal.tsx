import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Toast } from '@/features/account/components/Toast'
import { useAuthContext } from '../context/authContextObject'
import { useAutoOpenAuthModal } from '../hooks/useAuthModal'
import { AuthForm } from './AuthForm'
import { AuthShowcase } from './AuthShowcase'
import { CloseButton } from './CloseButton'

export function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    toastMessage,
    dismissToast,
  } = useAuthContext()
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement | null>(null)

  // Auto-open 2.4s after first visit when logged out (once per session)
  useAutoOpenAuthModal(2400)

  // Lock body scroll & manage Escape + focus trap while open
  useEffect(() => {
    if (!isAuthModalOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      const firstInput = dialog.querySelector<HTMLElement>(
        'input, button, [href], [tabindex]:not([tabindex="-1"])'
      )
      firstInput?.focus()
    }, 30)

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeAuthModal()
        return
      }

      if (e.key === 'Tab') {
        const dialog = dialogRef.current
        if (!dialog) return
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAuthModalOpen, closeAuthModal])

  if (typeof document === 'undefined') return null

  return (
    <>
      {createPortal(
        <AnimatePresence>
          {isAuthModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 md:items-center md:p-6">
              {/* Dimmed blurred backdrop */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.22 }}
                onClick={closeAuthModal}
                className="fixed inset-0 bg-[var(--auth-backdrop)] backdrop-blur-md"
                aria-hidden="true"
              />

              {/* Centered Modal Container */}
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="auth-modal-heading"
                initial={
                  reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  fontFamily: 'var(--auth-font)',
                  background:
                    'linear-gradient(135deg, var(--auth-grad-tl) 0%, var(--auth-grad-mid) 48%, var(--auth-grad-br) 100%)',
                }}
                className="relative z-10 grid h-dvh max-h-dvh w-full grid-cols-1 overflow-y-auto rounded-none shadow-2xl safe-pt safe-pb md:h-[640px] md:max-h-[84dvh] md:w-[94vw] md:max-w-[980px] md:grid-cols-[58%_42%] md:overflow-hidden md:rounded-[34px] lg:w-[88vw] lg:grid-cols-[46%_54%]"
              >
                {/* Floating Close Button at top-right (notched into image corner on desktop) */}
                <div className="absolute top-3.5 right-3.5 z-30 md:top-5 md:right-5">
                  <CloseButton onClick={closeAuthModal} />
                </div>

                {/* Left Form Panel (~45%) */}
                <div className="min-w-0">
                  <AuthForm />
                </div>

                {/* Right Image Showcase Panel (~55%, inset with margin) */}
                <div className="hidden p-3.5 md:block lg:p-4">
                  <AuthShowcase />
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      <Toast message={toastMessage} onDismiss={dismissToast} />
    </>
  )
}
