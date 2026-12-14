'use client'

import { useEffect } from 'react'

/* Every Get Pro on the site is a plain link to /checkout/…, which answers with a redirect to Dodo. Until Dodo's page
   paints, a tap used to show nothing, and phone recordings showed people tapping again or scrolling on. So the moment
   one is pressed it says "Opening checkout…" in its own ink, ignores further presses, and comes back if the visitor
   returns (back button) or the page never leaves. One listener, no change to any button. */
const SELECTOR = 'a[href^="/checkout/"]'
const RESET_MS = 10000

const CSS = `
${SELECTOR}[data-pending] { position: relative; cursor: progress; }
${SELECTOR}[data-pending] > * , ${SELECTOR}[data-pending] { color: transparent !important; }
${SELECTOR}[data-pending] > * { visibility: hidden; }
${SELECTOR}[data-pending]::after {
  content: attr(data-pending);
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  padding: 0 8px; white-space: nowrap; overflow: hidden;
  color: var(--pending-ink); visibility: visible;
  animation: pending-in 160ms cubic-bezier(0.2, 0, 0, 1) both;
}
@keyframes pending-in { from { opacity: 0 } to { opacity: 1 } }
@media (prefers-reduced-motion: reduce) { ${SELECTOR}[data-pending]::after { animation: none } }
`

function clear() {
  document.querySelectorAll<HTMLElement>(`${SELECTOR}[data-pending]`).forEach((a) => {
    a.removeAttribute('data-pending')
    a.removeAttribute('aria-busy')
    a.style.removeProperty('--pending-ink')
  })
}

export function CheckoutPending() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const press = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.<HTMLElement>(SELECTOR)
      if (!link || link.getAttribute('target') === '_blank') return
      if (link.hasAttribute('data-pending')) {
        e.preventDefault()
        return
      }
      link.style.setProperty('--pending-ink', getComputedStyle(link).color)
      link.setAttribute('data-pending', link.offsetWidth < 150 ? 'Opening…' : 'Opening checkout…')
      link.setAttribute('aria-busy', 'true')
      clearTimeout(timer)
      timer = setTimeout(clear, RESET_MS)
    }
    /* Back from Dodo through the back/forward cache: the button must be a button again */
    const back = (e: PageTransitionEvent) => {
      if (e.persisted) clear()
    }
    document.addEventListener('click', press)
    window.addEventListener('pageshow', back)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('click', press)
      window.removeEventListener('pageshow', back)
    }
  }, [])
  return <style>{CSS}</style>
}
