'use client'

import { cloneElement, isValidElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { ReactElement, ReactNode, Ref } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ease } from '@/lab/lib/motion'

/** Kbd, Tooltip and Spinner on the tokens locked Dec 4. */

// ── Kbd ──────────────────────────────────────────────────────────────────────

export function Kbd({ keys, onInk = false, ref }: { keys: string[]; onInk?: boolean; ref?: Ref<HTMLSpanElement> }) {
  return (
    <span ref={ref} className="f-ui inline-flex items-center gap-[3px] pointer-coarse:hidden">
      {keys.map((k) => (
        <kbd
          key={k}
          className={`inline-flex h-5 min-w-5 items-center justify-center rounded-[4px] px-1 font-[inherit] text-[11px] leading-none font-medium ${
            onInk
              ? 'bg-white/14 text-white/75'
              : 'bg-surface-2 text-ink-2 shadow-[inset_0_-1px_0_rgb(0_0_0/0.08),0_0_0_0.5px_rgb(0_0_0/0.08)] dark:shadow-[inset_0_-1px_0_rgb(0_0_0/0.4),0_0_0_0.5px_rgb(255_255_255/0.1)]'
          }`}
        >
          {k}
        </kbd>
      ))}
    </span>
  )
}

// ── Tooltip ──────────────────────────────────────────────────────────────────

export type Side = 'top' | 'bottom' | 'left' | 'right'

/** The bubble itself, also used as a static specimen. */
export function Bubble({ children, shortcut, ref, id }: { children: ReactNode; shortcut?: string[]; ref?: Ref<HTMLSpanElement>; id?: string }) {
  return (
    <span
      ref={ref}
      id={id}
      role="tooltip"
      className="f-ui inline-flex h-6 items-center gap-2 rounded-[6px] bg-[#18181b] px-2 text-[12px] leading-4 font-medium whitespace-nowrap text-white shadow-[0_4px_12px_-2px_rgb(0_0_0/0.25),0_0_0_0.5px_rgb(0_0_0/0.5)] dark:bg-[#2a2a2e] dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.12),0_4px_12px_-2px_rgb(0_0_0/0.6)]"
    >
      {children}
      {shortcut && <Kbd keys={shortcut} onInk />}
    </span>
  )
}

// Once one tooltip has shown, the next opens instantly for a moment, so scanning a toolbar doesn't wait each time.
let warmUntil = 0
const DELAY = 500
const WARM = 400
const OFFSET = 6

export function Tooltip({ content, shortcut, side = 'top', className = '', children }: { content: ReactNode; shortcut?: string[]; side?: Side; className?: string; children: ReactElement }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const anchor = useRef<HTMLSpanElement>(null)
  const bubble = useRef<HTMLSpanElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const id = useId()
  const reduce = useReducedMotion()

  const show = () => {
    clearTimeout(timer.current)
    const wait = Date.now() < warmUntil ? 0 : DELAY
    timer.current = setTimeout(() => setOpen(true), wait)
  }
  const hide = () => {
    clearTimeout(timer.current)
    if (open) warmUntil = Date.now() + WARM
    setOpen(false)
  }

  useLayoutEffect(() => {
    if (!open || !anchor.current || !bubble.current) return
    const a = anchor.current.getBoundingClientRect()
    const b = bubble.current.getBoundingClientRect()
    const x = side === 'left' ? a.left - b.width - OFFSET : side === 'right' ? a.right + OFFSET : a.left + a.width / 2 - b.width / 2
    const y = side === 'top' ? a.top - b.height - OFFSET : side === 'bottom' ? a.bottom + OFFSET : a.top + a.height / 2 - b.height / 2
    setPos({ x: Math.max(8, Math.min(x, innerWidth - b.width - 8)), y })
  }, [open, side])

  useEffect(() => {
    if (!open) return
    const close = () => hide()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && hide()
    addEventListener('scroll', close, true)
    addEventListener('keydown', esc)
    return () => {
      removeEventListener('scroll', close, true)
      removeEventListener('keydown', esc)
    }
  })

  useEffect(() => () => clearTimeout(timer.current), [])

  const from = { top: { y: 3 }, bottom: { y: -3 }, left: { x: 3 }, right: { x: -3 } }[side]
  const child = isValidElement<{ 'aria-describedby'?: string }>(children) ? cloneElement(children, { 'aria-describedby': open ? id : undefined }) : children

  return (
    <span
      ref={anchor}
      className={`inline-flex ${className}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && show()}
      onPointerLeave={hide}
      onPointerDown={hide}
      onFocus={(e) => e.target.matches(':focus-visible') && show()}
      onBlur={hide}
    >
      {child}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.span
                className="pointer-events-none fixed z-[100]"
                style={{ left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? 'visible' : 'hidden' }}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, ...from }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
                transition={{ duration: 0.12, ease: ease.out }}
              >
                <Bubble ref={bubble} id={id} shortcut={shortcut}>
                  {content}
                </Bubble>
              </motion.span>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </span>
  )
}

// ── Spinner ──────────────────────────────────────────────────────────────────

export function Spinner({ size = 16, label = 'Loading', ref }: { size?: 12 | 14 | 16 | 20; label?: string; ref?: Ref<HTMLSpanElement> }) {
  const stroke = size <= 14 ? 1.5 : 1.75
  const r = 8 - stroke
  return (
    <span ref={ref} role="status" aria-label={label} className="inline-flex shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden className="motion-safe:animate-spin" style={{ animationDuration: '0.7s' }}>
        <circle cx="8" cy="8" r={r} stroke="currentColor" strokeOpacity="0.2" strokeWidth={stroke} />
        <path d={`M${8 + r} 8A${r} ${r} 0 0 0 8 ${8 - r}`} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" />
      </svg>
    </span>
  )
}

/** Shows its children only if `active` lasts longer than `after` ms, so fast work never flashes a spinner. */
export function Delayed({ active, after = 300, children }: { active: boolean; after?: number; children: ReactNode }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (!active) {
      setShown(false)
      return
    }
    const t = setTimeout(() => setShown(true), after)
    return () => clearTimeout(t)
  }, [active, after])
  return shown ? <>{children}</> : null
}
