import { keyEmail, planFor } from '@/lib/account/keys'
import { INDIA_PRODUCT } from './pro'

export type Plan = 'pro' | 'all'
export type Check = { ok: true; plan: Plan; email: string | null } | { ok: false; reason: string }

const ids = (v: string | undefined) => new Set((v ?? '').split(',').map((s) => s.trim()).filter(Boolean))

export function planOfProduct(id: string | null | undefined): Plan | null {
  if (!id) return null
  if (ids(process.env.DETENT_PLAN_ALL).has(id)) return 'all'
  return ids(process.env.DETENT_PLAN_PRO).has(id) || id === INDIA_PRODUCT ? 'pro' : null
}

/* Team products are the ones in the Team checkout links (NEXT_PUBLIC_CHECKOUT_TEAM_<seats>), so the webhook
   knows how many seats a payment bought without a second list of ids. Their ids also sit in DETENT_PLAN_PRO. */
const TEAM_LINKS: [number, string | undefined][] = [
  [3, process.env.NEXT_PUBLIC_CHECKOUT_TEAM_3],
  [5, process.env.NEXT_PUBLIC_CHECKOUT_TEAM_5],
  [10, process.env.NEXT_PUBLIC_CHECKOUT_TEAM_10],
]

export function seatsOfProduct(id: string | null | undefined): number | null {
  if (!id) return null
  const found = TEAM_LINKS.find(([, link]) => link?.match(/\/buy\/(pdt_[A-Za-z0-9]+)/)?.[1] === id)
  return found ? found[0] : null
}

export async function checkLicence(key: string): Promise<Check> {
  const dev = process.env.DETENT_DEV_KEY
  if (dev && key === dev) return { ok: true, plan: 'all', email: null }
  const email = await keyEmail(key)
  if (!email) return { ok: false, reason: 'That key isn’t one of ours.' }
  const plan = await planFor(email)
  return plan ? { ok: true, plan, email } : { ok: false, reason: `No Pro purchase on ${email} yet.` }
}
