import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { updateUserProfile } from '../services/account.service'
import type { Gender, UserProfile } from '../types/account.types'

interface PersonalDraft {
  firstName: string
  lastName: string
  gender: Gender
  dob: string
}

export function useProfileForm(user: UserProfile | null) {
  const queryClient = useQueryClient()

  const [editingPersonal, setEditingPersonal] = useState(false)
  const [personalDraftState, setPersonalDraftState] = useState<PersonalDraft>({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    gender: user?.gender ?? 'male',
    dob: user?.dob ?? '',
  })

  const [editingEmail, setEditingEmail] = useState(false)
  const [emailDraftState, setEmailDraftState] = useState(user?.email ?? '')

  const [editingPhone, setEditingPhone] = useState(false)
  const [phoneDraftState, setPhoneDraftState] = useState(user?.phone ?? '')

  const [savingSection, setSavingSection] = useState<
    'personal' | 'email' | 'phone' | 'all' | null
  >(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!toastMessage) return
    const t = window.setTimeout(() => setToastMessage(null), 3200)
    return () => window.clearTimeout(t)
  }, [toastMessage])

  const personalDraft = useMemo<PersonalDraft>(
    () =>
      editingPersonal
        ? personalDraftState
        : {
            firstName: user?.firstName ?? '',
            lastName: user?.lastName ?? '',
            gender: user?.gender ?? 'male',
            dob: user?.dob ?? '',
          },
    [editingPersonal, personalDraftState, user]
  )

  const emailDraft = editingEmail ? emailDraftState : (user?.email ?? '')
  const phoneDraft = editingPhone ? phoneDraftState : (user?.phone ?? '')

  const startEditPersonal = useCallback(() => {
    setPersonalDraftState({
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      gender: user?.gender ?? 'male',
      dob: user?.dob ?? '',
    })
    setEditingPersonal(true)
    setEditingEmail(false)
    setEditingPhone(false)
  }, [user])

  const startEditEmail = useCallback(() => {
    setEmailDraftState(user?.email ?? '')
    setEditingEmail(true)
    setEditingPersonal(false)
    setEditingPhone(false)
  }, [user])

  const startEditPhone = useCallback(() => {
    setPhoneDraftState(user?.phone ?? '')
    setEditingPhone(true)
    setEditingPersonal(false)
    setEditingEmail(false)
  }, [user])

  // Inline validation
  const firstNameError =
    editingPersonal && personalDraft.firstName.trim().length < 2
      ? 'Please enter at least 2 characters for your first name.'
      : undefined

  const lastNameError =
    editingPersonal && personalDraft.lastName.trim().length < 1
      ? 'Please enter your last name.'
      : undefined

  const isPersonalDirty =
    Boolean(user) &&
    (personalDraft.firstName.trim() !== user?.firstName ||
      personalDraft.lastName.trim() !== user?.lastName ||
      personalDraft.gender !== user?.gender ||
      personalDraft.dob !== user?.dob)

  const canSavePersonal =
    editingPersonal && isPersonalDirty && !firstNameError && !lastNameError

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const emailError =
    editingEmail && !emailRegex.test(emailDraft.trim())
      ? 'Please enter a valid email address (e.g. name@domain.com).'
      : undefined

  const isEmailDirty = Boolean(user) && emailDraft.trim() !== user?.email
  const canSaveEmail = editingEmail && isEmailDirty && !emailError

  const cleanPhone = phoneDraft.replace(/\s+/g, '')
  const phoneError =
    editingPhone && !/^[6-9]\d{9}$/.test(cleanPhone)
      ? 'Please enter a valid 10-digit Indian mobile number starting with 6–9.'
      : undefined

  const isPhoneDirty = Boolean(user) && cleanPhone !== user?.phone
  const canSavePhone = editingPhone && isPhoneDirty && !phoneError

  const activeEditSection: 'personal' | 'email' | 'phone' | null = editingPersonal
    ? 'personal'
    : editingEmail
      ? 'email'
      : editingPhone
        ? 'phone'
        : null

  const isAnyDirty = Boolean(
    (editingPersonal && isPersonalDirty) ||
      (editingEmail && isEmailDirty) ||
      (editingPhone && isPhoneDirty)
  )

  const canSaveAny = Boolean(
    (!editingPersonal || canSavePersonal) &&
      (!editingEmail || canSaveEmail) &&
      (!editingPhone || canSavePhone) &&
      isAnyDirty
  )

  const savePersonal = useCallback(async () => {
    if (!canSavePersonal) return
    setSavingSection('personal')
    try {
      await updateUserProfile({
        firstName: personalDraft.firstName.trim(),
        lastName: personalDraft.lastName.trim(),
        gender: personalDraft.gender,
        dob: personalDraft.dob,
      })
      await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
      setEditingPersonal(false)
      setToastMessage('Profile updated successfully')
    } finally {
      setSavingSection(null)
    }
  }, [canSavePersonal, personalDraft, queryClient])

  const cancelPersonal = useCallback(() => {
    setEditingPersonal(false)
  }, [])

  const saveEmail = useCallback(async () => {
    if (!canSaveEmail) return
    setSavingSection('email')
    try {
      await updateUserProfile({ email: emailDraft.trim() })
      await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
      setEditingEmail(false)
      setToastMessage('Profile updated successfully')
    } finally {
      setSavingSection(null)
    }
  }, [canSaveEmail, emailDraft, queryClient])

  const cancelEmail = useCallback(() => {
    setEditingEmail(false)
  }, [])

  const savePhone = useCallback(async () => {
    if (!canSavePhone) return
    setSavingSection('phone')
    try {
      await updateUserProfile({ phone: cleanPhone })
      await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
      setEditingPhone(false)
      setToastMessage('Profile updated successfully')
    } finally {
      setSavingSection(null)
    }
  }, [canSavePhone, cleanPhone, queryClient])

  const cancelPhone = useCallback(() => {
    setEditingPhone(false)
  }, [])

  const saveAllDirty = useCallback(async () => {
    if (editingPersonal && canSavePersonal) {
      await savePersonal()
      return
    }
    if (editingEmail && canSaveEmail) {
      await saveEmail()
      return
    }
    if (editingPhone && canSavePhone) {
      await savePhone()
    }
  }, [
    editingPersonal,
    canSavePersonal,
    savePersonal,
    editingEmail,
    canSaveEmail,
    saveEmail,
    editingPhone,
    canSavePhone,
    savePhone,
  ])

  const discardAll = useCallback(() => {
    setEditingPersonal(false)
    setEditingEmail(false)
    setEditingPhone(false)
  }, [])

  const updateAvatar = useCallback(
    async (avatarDataUrl: string) => {
      await updateUserProfile({ avatar: avatarDataUrl })
      await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] })
      setToastMessage('Profile photo updated')
    },
    [queryClient]
  )

  return {
    activeEditSection,
    isAnyDirty,
    canSaveAny,
    saveAllDirty,
    discardAll,
    updateAvatar,

    editingPersonal,
    startEditPersonal,
    personalDraft,
    setPersonalDraft: setPersonalDraftState,
    firstNameError,
    lastNameError,
    canSavePersonal,
    savePersonal,
    cancelPersonal,

    editingEmail,
    startEditEmail,
    emailDraft,
    setEmailDraft: setEmailDraftState,
    emailError,
    canSaveEmail,
    saveEmail,
    cancelEmail,

    editingPhone,
    startEditPhone,
    phoneDraft,
    setPhoneDraft: setPhoneDraftState,
    phoneError,
    canSavePhone,
    savePhone,
    cancelPhone,

    savingSection,
    toastMessage,
    setToastMessage,
  }
}
