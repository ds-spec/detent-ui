'use client'

import { cloneElement, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactElement, ReactNode, Ref } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { tap } from '../../lib/feel'
import { ease, spring } from '../../lib/motion'
import { Layer, fill, frameOf, inFrame, originOf, place, useDismiss, useHost, useReposition } from '../../lib/layer'
import type { Align, Side } from '../../lib/layer'

export type PopoverHandle = { open(): void; close(): void }

const ROTATE: Record<Side, number> = { bottom: 0, top: 180, right: -90, left: 90 }

const ITEM = '[role^="menuitem"]:not([aria-disabled="true"])'
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),textarea,select,[tabindex]:not([tabindex="-1"])'

export function menuKeys(e: KeyboardEvent<HTMLElement>) {
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>(ITEM)]
  const n = items.length
  if (!n) return
  const at = items.indexOf(document.activeElement as HTMLElement)
  const to = (i: number) => {
    e.preventDefault()
    e.stopPropagation()
    items[(i + n) % n].focus()
  }
  if (e.key === 'ArrowDown') to(at + 1)
  else if (e.key === 'ArrowUp') to(at < 0 ? -1 : at - 1)
  else if (e.key === 'Home') to(0)
  else if (e.key === 'End') to(-1)
  else if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const k = e.key.toLowerCase()
    for (let s = 1; s <= n; s++) {
      const i = (at + s + n) % n
      if (items[i].textContent?.trim().toLowerCase().startsWith(k)) return to(i)
    }
  }
}

export function Popover({
  trigger,
  children,
  side = 'bottom',
  align = 'center',
  arrow = true,
  label,
  className = '',
  menu = false,
  ref,
}: {
  trigger: ReactElement<Record<string, unknown>>
  children: ReactNode
  side?: Side
  align?: Align
  arrow?: boolean
  label: string
  className?: string
  menu?: boolean
  ref?: Ref<PopoverHandle>
}) {
  const [state, setState] = useState<{ quiet: boolean; last?: boolean } | null>(null)
  const id = useId()
  const [at, setAt] = useState<ReturnType<typeof place> | null>(null)
  const anchor = useRef<HTMLSpanElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const { contained, frame } = useHost()
  const reduce = useReducedMotion()

  const measure = () => {
    if (!panel.current || !anchor.current) return
    const f = frameOf(frame)
    const next = place(inFrame(anchor.current.getBoundingClientRect(), f), { w: panel.current.offsetWidth, h: panel.current.offsetHeight }, f, side, align, arrow ? 12 : 8)
    setAt((a) => (a && a.x === next.x && a.y === next.y && a.side === next.side && a.arrow === next.arrow ? a : next))
  }
  useLayoutEffect(() => {
    if (state && !at) measure()
  })
  useReposition(!!state, measure)
  useEffect(() => {
    if (!state || !panel.current) return
    const ro = new ResizeObserver(() => measure())
    ro.observe(panel.current)
    return () => ro.disconnect()
  })

  const close = () => {
    const quiet = state?.quiet
    const inside = panel.current?.contains(document.activeElement)
    setState(null)
    if (!quiet && inside) anchor.current?.querySelector<HTMLElement>('button,[tabindex]')?.focus({ preventScroll: true })
  }
  useDismiss(!!state, [panel, anchor], close)

  const away = (e: KeyboardEvent<HTMLElement>) => {
    e.preventDefault()
    const from = anchor.current?.querySelector<HTMLElement>('button,[tabindex]')
    setState(null)
    const all = [...document.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => !panel.current?.contains(el) && el.offsetParent !== null)
    const i = from ? all.indexOf(from) : -1
    ;(all[i + (e.shiftKey ? -1 : 1)] ?? from)?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!state || state.quiet || !at) return
    const p = panel.current
    const items = menu ? [...(p?.querySelectorAll<HTMLElement>(ITEM) ?? [])] : []
    const first = menu
      ? (state.last ? items[items.length - 1] : (items.find((i) => i.getAttribute('aria-checked') === 'true') ?? items[0]))
      : p?.querySelector<HTMLElement>(FOCUSABLE)
    ;(first ?? p)?.focus({ preventScroll: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, at === null])

  useImperativeHandle(ref, () => ({
    open: () => {
      setAt(null)
      setState({ quiet: true })
    },
    close,
  }))

  return (
    <>
      <span
        ref={anchor}
        className="inline-flex"
        onClick={() => {
          if (state) return close()
          tap()
          setAt(null)
          setState({ quiet: false })
        }}
        onKeyDown={(e) => {
          if (!menu || state || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return
          e.preventDefault()
          setAt(null)
          setState({ quiet: false, last: e.key === 'ArrowUp' })
        }}
      >
        {cloneElement(trigger, { 'aria-haspopup': menu ? 'menu' : 'dialog', 'aria-expanded': !!state, 'aria-controls': state ? id : undefined })}
      </span>
      <Layer>
        <div className={`${fill(contained)} pointer-events-none z-50`}>
          <AnimatePresence>
            {state && (
              <motion.div
                key="popover"
                ref={panel}
                id={id}
                role={menu ? 'menu' : 'dialog'}
                aria-label={label}
                tabIndex={-1}
                onKeyDown={
                  menu
                    ? (e) => {
                        if (e.key === 'Tab') return away(e)
                        menuKeys(e)
                      }
                    : undefined
                }
                className={`absolute left-0 top-0 rounded-menu bg-surface shadow-modal outline-none ${className}`}
                style={{ x: at?.x ?? 0, y: at?.y ?? 0, visibility: at ? 'visible' : 'hidden', transformOrigin: at ? originOf(at.side, at.arrow) : undefined, pointerEvents: 'auto' }}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                animate={at ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.13, ease: ease.out } }}
                transition={spring.snappy}
              >
                {arrow && at && <Arrow side={at.side} at={at.arrow} />}
                {children}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Layer>
    </>
  )
}

function Arrow({ side, at }: { side: Side; at: number }) {
  const across = side === 'top' || side === 'bottom'
  const pos = across ? { left: at - 9, [side === 'bottom' ? 'top' : 'bottom']: -8 } : { top: at - 4, [side === 'right' ? 'left' : 'right']: -13 }
  return (
    <svg aria-hidden width="18" height="9" viewBox="0 0 18 9" className="absolute" style={{ ...pos, transform: `rotate(${ROTATE[side]}deg)` }}>
      <path d="M0 9 L7.3 1.6 Q9 0 10.7 1.6 L18 9 Z" fill="var(--surface)" />
      <path d="M0.5 8.6 L7.3 1.6 Q9 0 10.7 1.6 L17.5 8.6" fill="none" stroke="var(--line)" strokeWidth="1" />
    </svg>
  )
}
