import { useState } from 'react'
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Laptop,
  Lock,
  Mail,
  Shield,
  SlidersHorizontal,
  Smartphone,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useProfileForm } from '../hooks/useProfileForm'
import {
  getSecurityPreferences,
  saveSecurityPreferences,
} from '../services/account.service'
import type { Gender, SecurityPreferences } from '../types/account.types'
import { ConfirmModal } from './ConfirmModal'
import { FaqAccordion, type AccountFaqItem } from './FaqAccordion'
import { RadioPills } from './RadioPills'
import { Toast } from './Toast'
import { FloatingInput } from './profile/FloatingInput'
import { ProfileHero } from './profile/ProfileHero'
import { SaveBar } from './profile/SaveBar'
import { SectionCard } from './profile/SectionCard'
import { Switch } from './profile/Switch'
import { ValueRow } from './profile/ValueRow'

const PROFILE_FAQS: AccountFaqItem[] = [
  {
    id: 'p-faq-1',
    question: 'What happens when I update my email address or mobile number?',
    answer:
      'Your MegaMart login ID, order updates, and delivery OTP alerts automatically switch to your newly saved email or mobile number. Active orders continue using the contact details captured at checkout.',
  },
  {
    id: 'p-faq-2',
    question: 'When will my account be updated with the new details?',
    answer:
      'Changes take effect immediately once you click Save. Your profile, header greeting, and future order confirmations reflect the updated information right away.',
  },
  {
    id: 'p-faq-3',
    question: 'Does my seller account get affected?',
    answer:
      'Updating your personal profile name, gender, or date of birth does not alter your Seller Admin store settings or payouts. Seller GST and bank details are managed separately in Seller Admin.',
  },
  {
    id: 'p-faq-4',
    question: 'What is the difference between Deactivate Account and Delete Account?',
    answer:
      'Deactivating temporarily pauses your account so you can reactivate anytime by signing back in. Deleting permanently removes your profile, saved addresses, and wishlist.',
  },
]

const GENDER_OPTIONS: Array<{ value: Gender; label: string }> = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
]

function formatGenderLabel(g: Gender): string {
  if (g === 'female') return 'Female'
  if (g === 'other') return 'Other'
  return 'Male'
}

export function ProfileForm() {
  const { user, isLoading, logout } = useAuth()
  const form = useProfileForm(user)
  const [confirmAction, setConfirmAction] = useState<'deactivate' | 'delete' | null>(
    null
  )
  const [prefs, setPrefs] = useState<SecurityPreferences>(() =>
    getSecurityPreferences()
  )

  const updatePref = (patch: Partial<SecurityPreferences>, toastText?: string) => {
    const next = saveSecurityPreferences(patch)
    setPrefs(next)
    if (toastText) {
      form.setToastMessage(toastText)
    }
  }

  if (isLoading || !user) {
    return (
      <div className="space-y-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
          <div className="h-[136px] animate-pulse bg-primary/15" />
          <div className="space-y-4 p-6">
            <div className="h-12 w-56 animate-pulse rounded-xl bg-surface-muted" />
            <div className="grid grid-cols-3 gap-3">
              <div className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
              <div className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
              <div className="h-16 animate-pulse rounded-2xl bg-surface-muted" />
            </div>
          </div>
        </div>
        <div className="h-56 animate-pulse rounded-3xl bg-surface shadow-card" />
        <div className="h-40 animate-pulse rounded-3xl bg-surface shadow-card" />
      </div>
    )
  }

  const handleConfirmAccountAction = async () => {
    const action = confirmAction
    setConfirmAction(null)
    if (action === 'delete') {
      localStorage.removeItem('megamart:v1:profile')
      await logout()
      return
    }
    if (action === 'deactivate') {
      await logout()
    }
  }

  const browserLabel =
    typeof navigator !== 'undefined' && navigator.userAgent.includes('Chrome')
      ? 'Chrome on Desktop'
      : 'Current Browser'

  const hasValidPhone = /^[6-9]\d{9}$/.test(user.phone)

  return (
    <div className="space-y-6">
      {/* 1. Profile Hero Card */}
      <ProfileHero
        user={user}
        onAvatarChange={(dataUrl) => void form.updateAvatar(dataUrl)}
      />

      {/* 2. Personal Information Card */}
      <SectionCard
        icon={User}
        title="Personal Information"
        subtitle="Your name, gender and birthday"
        index={0}
        isEditing={form.editingPersonal}
        dimmed={
          Boolean(form.activeEditSection) &&
          form.activeEditSection !== 'personal'
        }
        canSave={form.canSavePersonal}
        isSaving={form.savingSection === 'personal'}
        onEdit={form.startEditPersonal}
        onSave={() => void form.savePersonal()}
        onCancel={form.cancelPersonal}
      >
        {!form.editingPersonal ? (
          <div className="grid grid-cols-1 divide-y divide-border/60 sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
            <div className="divide-y divide-border/60">
              <ValueRow
                label="First Name"
                value={user.firstName}
                emptyPlaceholder="Add first name"
                onAddClick={form.startEditPersonal}
              />
              <ValueRow
                label="Gender"
                value={formatGenderLabel(user.gender)}
              />
            </div>
            <div className="divide-y divide-border/60 border-t border-border/60 sm:border-t-0">
              <ValueRow
                label="Last Name"
                value={user.lastName}
                emptyPlaceholder="Add last name"
                onAddClick={form.startEditPersonal}
              />
              <ValueRow
                label="Date of Birth"
                value={user.dob}
                emptyPlaceholder="Add birthday"
                onAddClick={form.startEditPersonal}
              />
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void form.savePersonal()
            }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FloatingInput
                label="First Name"
                value={form.personalDraft.firstName}
                error={form.firstNameError}
                onChange={(e) =>
                  form.setPersonalDraft((prev) => ({
                    ...prev,
                    firstName: e.target.value,
                  }))
                }
              />
              <FloatingInput
                label="Last Name"
                value={form.personalDraft.lastName}
                error={form.lastNameError}
                onChange={(e) =>
                  form.setPersonalDraft((prev) => ({
                    ...prev,
                    lastName: e.target.value,
                  }))
                }
              />
            </div>

            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
              <RadioPills
                label="Gender"
                name="gender"
                options={GENDER_OPTIONS}
                value={form.personalDraft.gender}
                onChange={(gender) =>
                  form.setPersonalDraft((prev) => ({ ...prev, gender }))
                }
              />
              <FloatingInput
                label="Date of Birth (Optional)"
                type="date"
                value={form.personalDraft.dob}
                rightNode={
                  <Calendar className="h-4 w-4 text-text-muted" aria-hidden="true" />
                }
                onChange={(e) =>
                  form.setPersonalDraft((prev) => ({ ...prev, dob: e.target.value }))
                }
              />
            </div>
          </form>
        )}
      </SectionCard>

      {/* 3. Email Address Card */}
      <SectionCard
        icon={Mail}
        title="Email Address"
        subtitle="Used for order updates, receipts and account sign-in"
        index={1}
        isEditing={form.editingEmail}
        dimmed={
          Boolean(form.activeEditSection) && form.activeEditSection !== 'email'
        }
        canSave={form.canSaveEmail}
        isSaving={form.savingSection === 'email'}
        onEdit={form.startEditEmail}
        onSave={() => void form.saveEmail()}
        onCancel={form.cancelEmail}
      >
        {!form.editingEmail ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ValueRow
              label="Primary Email"
              value={user.email}
              badge={
                user.emailVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent/35 px-2.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Verified
                  </span>
                ) : undefined
              }
            />
            <button
              type="button"
              onClick={form.startEditEmail}
              className="cursor-pointer text-xs font-semibold text-primary hover:underline"
            >
              Change email
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void form.saveEmail()
            }}
            className="max-w-md space-y-2"
          >
            <FloatingInput
              label="Email Address"
              type="email"
              value={form.emailDraft}
              error={form.emailError}
              hint="We'll send a verification link to the new address"
              onChange={(e) => form.setEmailDraft(e.target.value)}
            />
          </form>
        )}
      </SectionCard>

      {/* 4. Mobile Number Card */}
      <SectionCard
        icon={Smartphone}
        title="Mobile Number"
        subtitle="Used for delivery OTP verification and quick support"
        index={2}
        isEditing={form.editingPhone}
        dimmed={
          Boolean(form.activeEditSection) && form.activeEditSection !== 'phone'
        }
        canSave={form.canSavePhone}
        isSaving={form.savingSection === 'phone'}
        onEdit={form.startEditPhone}
        onSave={() => void form.savePhone()}
        onCancel={form.cancelPhone}
      >
        {!form.editingPhone ? (
          <ValueRow
            label="Indian Mobile Number"
            value={user.phone ? `+91 ${user.phone}` : ''}
            emptyPlaceholder="Add 10-digit mobile number"
            onAddClick={form.startEditPhone}
            badge={
              hasValidPhone ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/35 px-2.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Verified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={form.startEditPhone}
                  className="cursor-pointer rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary hover:bg-primary/20"
                >
                  Verify now
                </button>
              )
            }
          />
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void form.savePhone()
            }}
            className="max-w-md"
          >
            <FloatingInput
              label="10-Digit Mobile Number"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={form.phoneDraft}
              error={form.phoneError}
              prefixNode={
                <span className="flex items-center gap-1.5 text-xs font-bold text-text">
                  <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary">
                    IN
                  </span>
                  <span>+91</span>
                </span>
              }
              rightNode={
                <span className="text-[11px] font-semibold text-text-muted tabular-nums">
                  {form.phoneDraft.length}/10
                </span>
              }
              onChange={(e) =>
                form.setPhoneDraft(e.target.value.replace(/[^0-9]/g, ''))
              }
            />
          </form>
        )}
      </SectionCard>

      {/* 5. Login & Security Card */}
      <SectionCard
        icon={Shield}
        title="Login & Security"
        subtitle="Keep your MegaMart account protected"
        index={3}
        dimmed={Boolean(form.activeEditSection)}
      >
        <div className="divide-y divide-border/60">
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0">
            <div className="flex items-center gap-3">
              <Lock className="h-4 w-4 text-text-muted" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-text">Password</p>
                <p className="text-xs text-text-muted">
                  Last changed {prefs.passwordLastChanged}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updatePref(
                  { passwordLastChanged: 'just now' },
                  'Password reset instructions sent to your email'
                )
              }
              className="cursor-pointer rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary"
            >
              Change
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div>
              <p className="text-sm font-semibold text-text">Two-step verification</p>
              <p className="text-xs text-text-muted">
                Require a one-time code when signing in on a new device
              </p>
            </div>
            <Switch
              checked={prefs.twoFactorEnabled}
              ariaLabel="Toggle two-step verification"
              onChange={(val) =>
                updatePref(
                  { twoFactorEnabled: val },
                  val
                    ? 'Two-step verification enabled'
                    : 'Two-step verification paused'
                )
              }
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
            <div className="flex items-center gap-3">
              <Laptop className="h-4 w-4 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-text">Active sessions</p>
                <p className="text-xs text-text-muted">
                  This device · {browserLabel}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updatePref(
                  { otherSessionsLoggedOut: true },
                  'Signed out of all other devices'
                )
              }
              className="cursor-pointer text-xs font-semibold text-primary hover:underline"
            >
              Log out of other devices
            </button>
          </div>
        </div>
      </SectionCard>

      {/* 6. Preferences Card */}
      <SectionCard
        icon={SlidersHorizontal}
        title="Preferences"
        subtitle="Choose how MegaMart communicates with you"
        index={4}
        dimmed={Boolean(form.activeEditSection)}
      >
        <div className="divide-y divide-border/60">
          <div className="flex items-center justify-between gap-3 py-3 first:pt-0">
            <div>
              <p className="text-sm font-semibold text-text">Order updates</p>
              <p className="text-xs text-text-muted">
                SMS & email notifications for dispatch and doorstep delivery
              </p>
            </div>
            <Switch
              checked={prefs.orderUpdates}
              ariaLabel="Toggle order updates"
              onChange={(val) =>
                updatePref({ orderUpdates: val }, 'Preferences saved')
              }
            />
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <div>
              <p className="text-sm font-semibold text-text">Offers & deals</p>
              <p className="text-xs text-text-muted">
                Flash sales, price drops on wishlist items & exclusive coupons
              </p>
            </div>
            <Switch
              checked={prefs.offersDeals}
              ariaLabel="Toggle offers and deals"
              onChange={(val) =>
                updatePref({ offersDeals: val }, 'Preferences saved')
              }
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-3">
            <div>
              <p className="text-sm font-semibold text-text">Newsletter</p>
              <p className="text-xs text-text-muted">
                Weekly curated picks & buying guides from MegaMart
              </p>
            </div>
            <Switch
              checked={prefs.newsletter}
              ariaLabel="Toggle newsletter"
              onChange={(val) =>
                updatePref({ newsletter: val }, 'Preferences saved')
              }
            />
          </div>
        </div>
      </SectionCard>

      {/* 7. FAQs Section */}
      <FaqAccordion items={PROFILE_FAQS} />

      {/* 8. Danger Zone */}
      <section className="rounded-3xl border border-danger/25 bg-danger/[0.03] p-5 shadow-card sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-danger/10 text-danger">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-0.5">
              <h2 className="font-display text-base font-bold text-text">
                Danger Zone
              </h2>
              <p className="text-xs text-text-muted">
                Temporarily pause your account or permanently delete all saved data.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setConfirmAction('deactivate')}
              className="rounded-full"
            >
              Deactivate Account
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={() => setConfirmAction('delete')}
              className="rounded-full"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </section>

      {/* Sticky Save Bar */}
      <SaveBar
        visible={form.isAnyDirty}
        canSave={form.canSaveAny}
        isSaving={form.savingSection !== null}
        onDiscard={form.discardAll}
        onSave={() => void form.saveAllDirty()}
      />

      {/* Confirmation Modal */}
      <ConfirmModal
        open={confirmAction !== null}
        title={
          confirmAction === 'delete'
            ? 'Delete your MegaMart account?'
            : 'Deactivate your MegaMart account?'
        }
        description={
          confirmAction === 'delete'
            ? 'This will permanently remove your saved profile details and sign you out. You can create a new account anytime.'
            : 'Your profile and notifications will be paused until you sign back in.'
        }
        confirmLabel={
          confirmAction === 'delete' ? 'Delete Account' : 'Deactivate Account'
        }
        danger={confirmAction === 'delete'}
        onConfirm={() => void handleConfirmAccountAction()}
        onCancel={() => setConfirmAction(null)}
      />

      {/* Brand Toast */}
      <Toast
        message={form.toastMessage}
        onDismiss={() => form.setToastMessage(null)}
      />
    </div>
  )
}
