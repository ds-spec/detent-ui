'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, Close } from '@/lab/icons'
import { Subscribe } from './Subscribe'
import { track } from './track'

/**
 * "Copied. Want the next component a week early?": a small card that asks for an email right after someone copies an
 * install line, the moment they have shown the most intent. Home and component pages only.
 *
 * - CopyCommand announces every copy with a `detent:copied` event; this listens for it.
 * - Once joined or closed it never comes back in this browser.
 * - Bottom left on laptops (the "what should I build next" card owns bottom right); on phones it sits above the buy bar.
 * - Joins the newsletter through /api/subscribe, source "home" or "component:<id>".
 */
const UI = [0.2, 0, 0, 1] as const
const SEEN = 'detent:early'

const seen = () => {
  try {
    return localStorage.getItem(SEEN) !== null
  } catch {
    return true
  }
}
const remember = (how: 'joined' | 'closed') => {
  try {
    localStorage.setItem(SEEN, how)
  } catch {}
}

/** The page's source for the list, or null where the card doesn't ask. */
const sourceOf = (path: string) => (path === '/' ? 'home' : /^\/components\/([a-z0-9-]{1,48})$/.exec(path)?.[1] ? `component:${path.slice(12)}` : null)

export function NextEarly() {
  const path = usePathname() ?? '/'
  const source = sourceOf(path)
  const reduce = useReducedMotion()
  /* The page it opened on: moving to another page closes it without remembering, so the next copy can ask again */
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === path
  const [joined, setJoined] = useState(false)
  const [item, setItem] = useState('')
  const timer = useRef(0)

  useEffect(() => {
    if (!source) return
    const copied = (e: Event) => {
      if (seen()) return
      const item = (e as CustomEvent<{ item?: string }>).detail?.item
      clearTimeout(timer.current)
      /* Let the copy tick land first */
      timer.current = window.setTimeout(() => {
        setItem(item ?? '')
        setOpenAt(path)
        track('early_ask_open', { page: path, item })
      }, 450)
    }
    window.addEventListener('detent:copied', copied)
    return () => {
      window.removeEventListener('detent:copied', copied)
      clearTimeout(timer.current)
    }
  }, [source, path])

  const close = () => {
    if (!joined) remember('closed')
    setOpenAt(null)
  }

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (!joined) remember('closed')
      setOpenAt(null)
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [open, joined])

  return (
    <AnimatePresence>
      {open && source && (
        <motion.div
          role="dialog"
          aria-label="Get the next component early"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: reduce ? 0 : 0.22, ease: UI }}
          className="early fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-3 right-3 z-[55] origin-bottom-left rounded-[12px] bg-surface p-4 shadow-[0_0_0_1px_var(--line-strong),0_2px_4px_-2px_rgb(0_0_0/0.06),0_28px_64px_-24px_rgb(0_0_0/0.35)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_0_0_1px_rgb(255_255_255/0.12),0_28px_64px_-24px_rgb(0_0_0/0.7)] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[380px]"
        >
          <style>{`html[data-buybar] .early { bottom: calc(max(12px, env(safe-area-inset-bottom)) + 64px) }`}</style>
          {/* What just happened, so the ask reads as the next step and not an interruption */}
          <div className="flex h-6 items-center gap-2">
            <span aria-hidden className="grid size-[18px] shrink-0 place-items-center rounded-full bg-[color-mix(in_oklch,var(--ok)_14%,transparent)] text-[var(--ok)]">
              <Check size={11} strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-ink-3">
              {item ? (
                <>
                  <span className="font-mono text-[12px] text-ink-2">{item}</span> copied
                </>
              ) : (
                'Copied'
              )}
            </span>
            <button type="button" onClick={close} aria-label="Close" className="ring-focus -mr-1.5 grid size-7 shrink-0 place-items-center rounded-[6px] text-ink-3 transition-colors duration-150 hover:bg-surface-2 hover:text-ink">
              <Close size={13} />
            </button>
          </div>
          <p className="mt-3 text-[17px] font-medium leading-[1.3] tracking-[-0.015em] text-ink">{joined ? 'You’re on the list.' : 'Want the next component a week early?'}</p>
          <p className="mt-1 text-[13px] leading-[1.5] text-ink-3">{joined ? 'The next one lands in your inbox before it’s on the site.' : 'One email when it ships, before it’s on the site.'}</p>
          <Subscribe
            source={source}
            size="xl"
            className="mt-4"
            label={
              <>
                Send it
                <ArrowRight size={14} />
              </>
            }
            done={
              <>
                Done. <span className="text-ink-3">Check your inbox.</span>
              </>
            }
            onDone={() => {
              setJoined(true)
              remember('joined')
              track('early_ask_joined', { page: path })
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
