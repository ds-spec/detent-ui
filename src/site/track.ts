'use client'

import posthog from 'posthog-js'

type Gtag = (...args: unknown[]) => void

export const gtag: Gtag = (...args) => (window as { gtag?: Gtag }).gtag?.(...args)

/** mobile under 768, tablet to 1023, desktop from 1024: the width the visitor is looking at right now. */
export function deviceBucket(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop'
  const w = window.innerWidth
  return w < 768 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop'
}

/* Every event name and the properties it carries. Existing names and properties stay as they are; new ones add here. */
export type Plan = 'pro' | 'team'
type Events = {
  pro_click: { cta: string; page: string; item?: string }
  begin_checkout: { cta?: string; page: string; plan: string; value?: number; currency: 'USD' }
  send_to_desktop_open: { page: string; item?: string; cta: string }
  send_to_desktop_submitted: { page: string; item?: string; opt_in: boolean; cta?: string }
  send_to_desktop_failed: { error: string }
  source_preview_open: { item: string; file: string }
  demo_inert_click: { control: string; page: string }
  error_boundary_shown: { page: string; error_name: string }
  pricing_tier_view: { page: string }
}
type Params = Record<string, string | number | boolean | undefined>

/** Sends an event to PostHog (and GA), with the visitor's device bucket on it. */
export function track<K extends keyof Events>(event: K, params: Events[K]): void
export function track(event: string, params?: Params): void
export function track(event: string, params?: Params) {
  gtag('event', event, params)
  const properties: Params = { ...params, device_bucket: deviceBucket() }
  delete properties.search_term
  posthog.capture(event, properties)
}
