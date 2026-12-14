'use client'

import { useSyncExternalStore } from 'react'

const EVENT = 'detent:pin'

const listen = (on: () => void) => {
  window.addEventListener('popstate', on)
  window.addEventListener(EVENT, on)
  return () => {
    window.removeEventListener('popstate', on)
    window.removeEventListener(EVENT, on)
  }
}

export function usePinnedState<S extends string>(states: readonly S[], fallback: S | null = null): { state: S | null; at?: number } {
  const search = useSyncExternalStore(listen, () => window.location.search, () => '')
  const q = new URLSearchParams(search)
  const asked = q.get('state') as S | null
  const raw = q.get('at')
  const at = raw === null || raw.trim() === '' || !Number.isFinite(Number(raw)) ? undefined : Math.min(100, Math.max(0, Number(raw)))
  return { state: asked && states.includes(asked) ? asked : fallback, at }
}

export function pinState(state: string | null) {
  const url = new URL(window.location.href)
  if (state) url.searchParams.set('state', state)
  else url.searchParams.delete('state')
  url.searchParams.delete('at')
  window.history.replaceState(null, '', url)
  window.dispatchEvent(new Event(EVENT))
}
