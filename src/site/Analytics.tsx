'use client'

import { useEffect } from 'react'
import posthog from 'posthog-js'
import { PLANS, TEAMS } from '@/catalog/pro'
import { PROMO, promoLive } from '@/catalog/promo'
import { track } from './track'

export function Analytics() {
  useEffect(() => {
    const buy = (e: MouseEvent) => {
      const target = e.target as Element | null
      /* A way to Pro taken: which surface sent them (data-cta) and from where, so the funnel can be split by it */
      const call = target?.closest?.('a[href^="https://cal.com/"]')
      if (call) {
        track('studio_book', { cta: call.textContent?.trim().slice(0, 40) || 'link', page: location.pathname })
        return
      }
      /* Team goes straight to Dodo (or to email until a size has a link), so neither rule below sees it: its own
         rule, keyed on the data-cta every Team button carries (<surface>-team-<seats>). */
      const team = target?.closest?.('a[data-cta*="-team-"]')
      if (team) {
        const cta = team.getAttribute('data-cta') ?? ''
        const seats = Number(cta.match(/-team-(\d+)/)?.[1])
        const size = TEAMS.find((t) => t.seats === seats)
        if (/^https?:/.test(team.getAttribute('href') ?? '')) track('begin_checkout', { plan: `team-${seats}`, value: size?.price, currency: 'USD', cta, page: location.pathname })
        else track('pro_click', { cta: `${cta}-email`, page: location.pathname })
        return
      }
      /* The /agencies hero sends people down to the Team card on the same page */
      const hero = target?.closest?.('a[data-cta="agencies-hero"]')
      if (hero) {
        track('pro_click', { cta: 'agencies-hero', page: location.pathname })
        return
      }
      const toPro = target?.closest?.('a[href="/pro"], a[href^="/pro#"], a[href^="/pro?"]')
      if (toPro) {
        track('pro_click', { cta: toPro.getAttribute('data-cta') ?? 'link', page: location.pathname })
        return
      }
      const link = target?.closest?.('a[href^="/checkout/"]')
      const href = link?.getAttribute('href')
      if (!href) return
      const plan = PLANS.find((p) => p.href === href)
      const sid = posthog.get_session_id?.()
      if (sid) document.cookie = `dt_ph=${encodeURIComponent(sid)}; path=/checkout; max-age=120; samesite=lax; secure`
      track('begin_checkout', { plan: plan?.id ?? href, value: plan && promoLive(PROMO) && PROMO.price < plan.price ? PROMO.price : plan?.price, currency: 'USD', cta: link?.getAttribute('data-cta') ?? undefined, page: location.pathname })
    }
    document.addEventListener('click', buy, true)
    return () => document.removeEventListener('click', buy, true)
  }, [])
  return null
}
