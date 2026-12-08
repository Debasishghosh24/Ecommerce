import { useState, type FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { useAuthContext } from '../context/authContextObject'
import { authService } from '../services/auth.service'
import { PasswordInput } from './PasswordInput'
import { PillInput } from './PillInput'
import { SocialButtons } from './SocialButtons'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function AuthForm() {
  const {
    authModalMode,
    setAuthModalMode,
    login,
    signup,
    closeAuthModal,
    showToast,
  } = useAuthContext()
  const reduceMotion = useReducedMotion()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState<{
    fullName?: boolean
    email?: boolean
    password?: boolean
  }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formNotice, setFormNotice] = useState<string | null>(null)

  const isSignup = authModalMode === 'signup'

  const fullNameError =
    isSignup && touched.fullName && fullName.trim().length < 2
      ? 'Please enter your full name (at least 2 characters).'
      : undefined

  const isDemoUsername = !isSignup && email.trim().toLowerCase() === 'emilys'
  const emailError =
    touched.email && !isDemoUsername && !EMAIL_REGEX.test(email.trim())
      ? 'Please enter a valid email address.'
      : undefined

  const passwordError =
    touched.password && password.length < 8
      ? 'Password must be at least 8 characters long.'
      : undefined

  const switchMode = (nextMode: 'signup' | 'login') => {
    setAuthModalMode(nextMode)
    setTouched({})
    setFormNotice(null)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormNotice(null)
    setTouched({ fullName: true, email: true, password: true })

    const invalidName = isSignup && fullName.trim().length < 2
    const invalidEmail = !isDemoUsername && !EMAIL_REGEX.test(email.trim())
    const invalidPass = password.length < 8

    if (invalidName || invalidEmail || invalidPass) return

    setIsSubmitting(true)
    try {
      if (isSignup) {
        await signup({ fullName: fullName.trim(), email: email.trim(), password })
      } else {
        await login({ email: email.trim(), password })
      }
    } catch {
      setFormNotice('Could not sign in right now. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSocial = async (provider: 'apple' | 'google') => {
    const res =
      provider === 'apple'
        ? await authService.loginWithApple()
        : await authService.loginWithGoogle()
    showToast(res.message)
  }

  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6 lg:px-9 lg:py-7">
      {/* Top-left Brand Pill Logo */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center rounded-full border border-[var(--auth-ink)]/70 bg-transparent px-4 py-1 text-[15px] font-light tracking-wide text-[var(--auth-ink)]">
          MegaMart
        </span>
      </div>

      {/* Vertically centered form column */}
      <div className="mx-auto my-auto w-full max-w-[380px] py-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={authModalMode}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            <div className="space-y-1 text-center">
              <h2
                id="auth-modal-heading"
                className="text-[26px] font-light tracking-tight text-[var(--auth-ink)] md:text-[32px]"
              >
                {isSignup ? 'Create an account' : 'Welcome back'}
              </h2>
              <p className="text-xs font-normal text-[var(--auth-ink)]/75 md:text-[14px]">
                {isSignup
                  ? 'Sign up and get your first order delivered free'
                  : 'Log in to continue shopping'}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              onFocusCapture={(e) => {
                if (window.innerWidth < 768 && e.target instanceof HTMLElement) {
                  e.target.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }
              }}
              noValidate
              className="space-y-2.5"
            >
              {isSignup && (
                <PillInput
                  label="Full name"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Sen"
                  value={fullName}
                  error={fullNameError}
                  onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                  onChange={(e) => setFullName(e.target.value)}
                />
              )}

              <PillInput
                label={isSignup ? 'Email' : 'Email or username'}
                type={isSignup ? 'email' : 'text'}
                autoComplete="email"
                placeholder={isSignup ? 'you@example.com' : 'you@example.com or emilys'}
                value={email}
                error={emailError}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                onChange={(e) => setEmail(e.target.value)}
              />

              <PasswordInput
                label="Password"
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                placeholder="••••••••••••"
                value={password}
                error={passwordError}
                showStrengthHint={isSignup && password.length > 0 && !passwordError}
                rightSlot={
                  !isSignup ? (
                    <button
                      type="button"
                      onClick={() =>
                        showToast('Password reset link feature coming soon')
                      }
                      className="cursor-pointer text-xs font-normal text-[var(--auth-muted)] underline hover:text-[var(--auth-ink)]"
                    >
                      Forgot password?
                    </button>
                  ) : undefined
                }
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                onChange={(e) => setPassword(e.target.value)}
              />

              {formNotice && (
                <p role="alert" className="px-4 text-center text-xs font-medium text-red-600">
                  {formNotice}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--auth-yellow)] text-[15px] font-medium text-[var(--auth-ink)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--auth-yellow-hover)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 md:h-[58px]"
                >
                  {isSubmitting && (
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  )}
                  <span>{isSubmitting ? 'Please wait...' : 'Submit'}</span>
                </button>
              </div>
            </form>

            <SocialButtons
              onAppleClick={() => void handleSocial('apple')}
              onGoogleClick={() => void handleSocial('google')}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom links */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--auth-muted)]">
        <p>
          {isSignup ? 'Have an account? ' : 'New here? '}
          <button
            type="button"
            onClick={() => switchMode(isSignup ? 'login' : 'signup')}
            className="cursor-pointer font-medium text-[var(--auth-ink)] underline underline-offset-2 hover:opacity-80"
          >
            {isSignup ? 'Sign in' : 'Create an account'}
          </button>
        </p>

        <Link
          to="/info/terms"
          onClick={closeAuthModal}
          className="text-[var(--auth-ink)] underline underline-offset-2 hover:opacity-80"
        >
          Terms & Conditions
        </Link>
      </div>
    </div>
  )
}
