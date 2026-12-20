'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { isAPIError } from 'better-auth/api'
import { getAuth, socialProviders, type Provider } from '@/lib/account/auth'
import { createKey, MAX_KEYS, purchaseFor, removeKey, saveFeedback } from '@/lib/account/keys'
import { deliver } from '@/lib/account/mail'
import { seatMail } from '@/lib/account/team-mail'
import { addMember, removeMember } from '@/lib/account/team'
import { safeNext } from '@/lib/account/next'
import { endOnboarding, finishIfInstalled, firstInstallSince, onboardingFor, saveBuilding, saveNote, saveSource, startOnboarding } from '@/lib/account/onboarding'
import { capture } from '@/lib/posthog-server'
import { currentAccount, currentEmail, endSession, normalEmail } from '@/lib/account/session'
import { cleanNote, isBuilding, isSource } from '@/site/account/welcome-options'

export type LinkState = { sent?: string; error?: string; email?: string }
export type KeyState = { secret?: string; error?: string }
export type FeedbackState = { saved?: boolean; error?: string }
export type SeatState = { added?: string; error?: string; email?: string }

export async function addSeat(_: SeatState, form: FormData): Promise<SeatState> {
  const owner = await currentEmail()
  if (!owner) redirect('/account')
  const email = normalEmail(form.get('email'))
  if (!email) return { error: 'That doesn’t look like an email address.', email: String(form.get('email') ?? '') }
  const done = await addMember(owner, email)
  if (!done.ok) return { error: done.error, email }
  try {
    await deliver({ to: email, ...seatMail({ owner }) })
  } catch (error) {
    console.error('[team] seat mail', error)
  }
  revalidatePath('/account')
  return { added: email }
}

export async function removeSeat(form: FormData) {
  const owner = await currentEmail()
  if (!owner) redirect('/account')
  const email = normalEmail(form.get('email'))
  if (email) await removeMember(owner, email)
  revalidatePath('/account')
}

export async function sendFeedback(_: FeedbackState, form: FormData): Promise<FeedbackState> {
  const email = await currentEmail()
  if (!email) redirect('/account')
  if (!(await purchaseFor(email))) return { error: 'This opens once Pro is on your account.' }
  const text = String(form.get('text') ?? '').trim().slice(0, 600)
  if (text.length < 3) return { error: 'Write a few words first.' }
  await saveFeedback(email, text, form.get('share') === 'on')
  revalidatePath('/account')
  return { saved: true }
}

export async function askForLink(_: LinkState, form: FormData): Promise<LinkState> {
  const email = normalEmail(form.get('email'))
  if (!email) return { error: 'That doesn’t look like an email address.', email: String(form.get('email') ?? '') }
  try {
    await (await getAuth()).api.signInMagicLink({ body: { email, callbackURL: safeNext(form.get('next')), errorCallbackURL: '/account/confirm' }, headers: await headers() })
    return { sent: email }
  } catch (error) {
    if (isAPIError(error) && error.statusCode === 429) return { error: 'That’s a lot of links. Try again in an hour.', email }
    console.error(error)
    return { error: 'Couldn’t send the email just now. Try again in a minute.', email }
  }
}

export async function signInWith(form: FormData) {
  const provider = String(form.get('provider')) as Provider
  if (!(provider in socialProviders())) redirect('/account')
  const next = safeNext(form.get('next'))
  const { url } = await (await getAuth()).api.signInSocial({ body: { provider, callbackURL: next, errorCallbackURL: next === '/account' ? '/account' : `/account?next=${next}` }, headers: await headers() })
  redirect(url ?? '/account')
}

export async function makeKey(_: KeyState, form: FormData): Promise<KeyState> {
  const email = await currentEmail()
  if (!email) redirect('/account')
  const secret = await createKey(email, String(form.get('name') ?? '').trim().slice(0, 40) || 'My key')
  if (!secret) return { error: `You can have ${MAX_KEYS} keys. Remove one first.` }
  revalidatePath('/account')
  return { secret }
}

export async function deleteKey(form: FormData) {
  const email = await currentEmail()
  if (!email) redirect('/account')
  await removeKey(email, String(form.get('id')))
  revalidatePath('/account')
}

export async function signOutHere() {
  await endSession()
}

async function proAccount() {
  const account = await currentAccount()
  if (!account) redirect('/account')
  return (await purchaseFor(account.email)) ? account : null
}

export async function answerOnboarding(step: 'building' | 'source' | 'key' | 'install', value: string, changed = false, typed?: string) {
  const account = await proAccount()
  if (!account) return { ok: false }
  const note = value === 'other' ? cleanNote(typed) || null : null
  if (step === 'building') {
    if (!isBuilding(value)) return { ok: false }
    await saveBuilding(account.email, value)
    await saveNote(account.email, 'building', note)
  } else if (step === 'source') {
    if (!isSource(value)) return { ok: false }
    await saveSource(account.email, value)
    await saveNote(account.email, 'source', note)
  } else await startOnboarding(account.email)
  const set = step === 'building' ? { building: value, building_note: note ?? undefined } : step === 'source' && value !== 'skipped' ? { found_via: value, found_via_note: note ?? undefined } : undefined
  await capture(account.id, 'pro_onboarding_answered', { step, value: value.slice(0, 60), note: note ?? undefined, changed, ...(set ? { $set: set } : {}) })
  if (changed) revalidatePath('/account')
  return { ok: true }
}

export async function finishOnboarding(skipped: boolean, step?: string) {
  const account = await proAccount()
  if (!account) return
  await endOnboarding(account.email, skipped)
  const saved = await onboardingFor(account.email)
  await capture(account.id, skipped ? 'pro_onboarding_skipped' : 'pro_onboarding_finished', { step, building: saved?.building ?? undefined, source: saved?.source ?? undefined })
  revalidatePath('/account')
}

export async function watchFirstInstall() {
  const account = await proAccount()
  if (!account) return { used: false, item: null, at: null }
  const saved = await onboardingFor(account.email)
  const first = await firstInstallSince(account.email, saved?.startedAt ?? Date.now())
  if (first.item && (await finishIfInstalled(account.email, saved))) await capture(account.id, 'pro_onboarding_finished', { step: 'install', building: saved?.building ?? undefined, source: saved?.source ?? undefined, first: first.item })
  return first
}
