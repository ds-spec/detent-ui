'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode, Ref } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ease } from '@/lab/lib/motion'
import { Check } from '@/lab/icons'
import { Button } from './Button'

/**
 * Menu and Dialog on the tokens locked Dec 4: menus at radius 8 with 28px rows at radius 6,
 * dialogs at radius 12 (the outer-frame step). Both portal to the body and give focus back on close.
 */

// ── Menu ─────────────────────────────────────────────────────────────────────

export type MenuEntry =
  | { kind?: 'item'; label: string; icon?: ReactNode; shortcut?: string; danger?: boolean; disabled?: boolean; checked?: boolean; onSelect?: () => void }
  | { kind: 'sep' }
  | { kind: 'label'; label: string }

const panel =
  'f-ui min-w-[200px] rounded-[8px] bg-surface p-1 text-[13px] leading-[18px] tracking-[-0.006em] shadow-[0_0_0_0.5px_rgb(0_0_0/0.08),0_8px_40px_rgb(0_0_0/0.06),0_12px_32px_-16px_rgb(0_0_0/0.18)] dark:bg-surface-2 dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.1),0_8px_40px_rgb(0_0_0/0.5),0_12px_32px_-16px_rgb(0_0_0/0.6)]'

/** The panel and its rows. Static when `active` is pinned, which is how the specimens show it. */
export function MenuPanel({ entries, active, onActive, onPick, ref, id, checks }: { entries: MenuEntry[]; active: number; onActive?: (i: number) => void; onPick?: (i: number) => void; ref?: Ref<HTMLDivElement>; id?: string; checks?: boolean }) {
  return (
    <div ref={ref} id={id} role="menu" className={panel}>
      {entries.map((e, i) => {
        if (e.kind === 'sep') return <div key={i} role="separator" className="-mx-1 my-1 h-px bg-[var(--line)]" />
        if (e.kind === 'label')
          return (
            <div key={i} className="flex h-6 items-center px-2 text-[12px] text-ink-3">
              {e.label}
            </div>
          )
        const on = i === active
        return (
          <div
            key={i}
            role={checks ? 'menuitemcheckbox' : 'menuitem'}
            aria-checked={checks ? !!e.checked : undefined}
            aria-disabled={e.disabled || undefined}
            data-active={on || undefined}
            onPointerMove={() => !e.disabled && onActive?.(i)}
            onClick={() => !e.disabled && onPick?.(i)}
            className={`flex h-7 cursor-default items-center gap-2 rounded-[6px] px-2 select-none ${e.disabled ? 'opacity-40' : ''} ${
              e.danger ? `text-danger ${on ? 'bg-[color-mix(in_oklch,var(--danger)_10%,transparent)]' : ''}` : `text-ink ${on ? 'bg-surface-2 dark:bg-white/6' : ''}`
            }`}
          >
            {checks && <span className="inline-flex size-4 items-center justify-center text-ink">{e.checked && <Check size={14} strokeWidth={2.4} />}</span>}
            {e.icon && <span className={`inline-flex size-4 items-center justify-center ${e.danger ? '' : 'text-ink-3'}`}>{e.icon}</span>}
            <span className="flex-1 truncate">{e.label}</span>
            {e.shortcut && <span className={`text-[12px] ${e.danger ? 'opacity-70' : 'text-ink-3'}`}>{e.shortcut}</span>}
          </div>
        )
      })}
    </div>
  )
}

const pickable = (e: MenuEntry) => (e.kind ?? 'item') === 'item' && !(e as { disabled?: boolean }).disabled

export function Menu({ trigger, entries, checks, align = 'start' }: { trigger: (p: { onClick: () => void; 'aria-expanded': boolean; 'aria-haspopup': 'menu'; 'aria-controls': string; ref: Ref<HTMLButtonElement> }) => ReactNode; entries: MenuEntry[]; checks?: boolean; align?: 'start' | 'end' }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const typed = useRef({ text: '', at: 0 })
  const id = useId()
  const reduce = useReducedMotion()

  const close = (refocus = true) => {
    setOpen(false)
    if (refocus) btn.current?.focus()
  }
  const pick = (i: number) => {
    const e = entries[i]
    if (!e || !pickable(e)) return
    ;(e as { onSelect?: () => void }).onSelect?.()
    close()
  }
  const move = (from: number, step: number) => {
    for (let n = 1; n <= entries.length; n++) {
      const i = (from + step * n + entries.length * 4) % entries.length
      if (pickable(entries[i])) return i
    }
    return from
  }

  useLayoutEffect(() => {
    if (!open || !btn.current || !box.current) return
    const a = btn.current.getBoundingClientRect()
    const b = box.current.getBoundingClientRect()
    const x = align === 'end' ? a.right - b.width : a.left
    const below = a.bottom + 4 + b.height < innerHeight - 8
    setPos({ x: Math.max(8, Math.min(x, innerWidth - b.width - 8)), y: below ? a.bottom + 4 : a.top - 4 - b.height })
  }, [open, align])

  // Focus moves in once the menu is placed and visible; a hidden element can't take focus.
  useEffect(() => {
    if (open && pos) box.current?.focus({ preventScroll: true })
  }, [open, pos])

  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) close(false)
    }
    const scroll = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) close(false)
    }
    addEventListener('pointerdown', away, true)
    addEventListener('scroll', scroll, true)
    return () => {
      removeEventListener('pointerdown', away, true)
      removeEventListener('scroll', scroll, true)
    }
  })

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') setActive((a) => move(a, 1))
    else if (e.key === 'ArrowUp') setActive((a) => move(a < 0 ? 0 : a, -1))
    else if (e.key === 'Home') setActive(move(-1, 1))
    else if (e.key === 'End') setActive(move(entries.length, -1))
    else if (e.key === 'Enter' || e.key === ' ') pick(active)
    else if (e.key === 'Escape' || e.key === 'Tab') close(e.key === 'Escape')
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      // Typeahead: letters typed within half a second build a prefix.
      const now = Date.now()
      typed.current = { text: (now - typed.current.at < 500 ? typed.current.text : '') + e.key.toLowerCase(), at: now }
      const i = entries.findIndex((x) => pickable(x) && (x as { label: string }).label.toLowerCase().startsWith(typed.current.text))
      if (i >= 0) setActive(i)
    } else return
    e.preventDefault()
  }

  return (
    <>
      {trigger({
        ref: btn,
        onClick: () => {
          setActive(-1)
          setPos(null)
          setOpen((o) => !o)
        },
        'aria-expanded': open,
        'aria-haspopup': 'menu',
        'aria-controls': id,
      })}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed z-[90] outline-none"
                style={{ left: pos?.x ?? 0, top: pos?.y ?? 0, visibility: pos ? 'visible' : 'hidden', transformOrigin: align === 'end' ? 'top right' : 'top left' }}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -2 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
                transition={{ duration: 0.14, ease: ease.out }}
              >
                <div ref={box} tabIndex={-1} onKeyDown={onKeyDown} className="outline-none" aria-activedescendant={undefined}>
                  <MenuPanel id={id} entries={entries} active={active} onActive={setActive} onPick={pick} checks={checks} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}

// ── Dialog ───────────────────────────────────────────────────────────────────

const sheet =
  'f-ui w-full max-w-[400px] rounded-[12px] bg-surface p-5 text-[13px] leading-5 tracking-[-0.006em] shadow-[0_0_0_0.5px_rgb(0_0_0/0.1),0_24px_64px_-12px_rgb(0_0_0/0.25),0_8px_20px_-8px_rgb(0_0_0/0.12)] dark:bg-surface-2 dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.1),0_24px_64px_-12px_rgb(0_0_0/0.7)]'

/** The dialog body: title, one or two lines, then actions on the right. Static for specimens. */
export function DialogPanel({ title, children, actions, ref, titleId, bodyId }: { title: string; children?: ReactNode; actions: ReactNode; ref?: Ref<HTMLDivElement>; titleId?: string; bodyId?: string }) {
  return (
    <div ref={ref} className={sheet}>
      <h2 id={titleId} className="text-[16px] leading-6 font-medium tracking-[-0.012em] text-ink">
        {title}
      </h2>
      {children && (
        <div id={bodyId} className="mt-1.5 text-[13px] leading-5 tracking-[-0.006em] text-ink-2">
          {children}
        </div>
      )}
      <div className="mt-5 flex justify-end gap-2">{actions}</div>
    </div>
  )
}

export function Dialog({ open, onClose, title, children, actions, role = 'dialog' }: { open: boolean; onClose: () => void; title: string; children?: ReactNode; actions: ReactNode; role?: 'dialog' | 'alertdialog' }) {
  const box = useRef<HTMLDivElement>(null)
  const back = useRef<HTMLElement | null>(null)
  const id = useId()
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return
    back.current = document.activeElement as HTMLElement
    const html = document.documentElement
    const was = html.style.overflow
    html.style.overflow = 'hidden'
    // Focus the element marked data-autofocus (the safe choice), else the first control.
    requestAnimationFrame(() => {
      const el = box.current?.querySelector<HTMLElement>('[data-autofocus]') ?? box.current?.querySelector<HTMLElement>('button, [href], input, textarea, select')
      el?.focus()
    })
    return () => {
      html.style.overflow = was
      back.current?.focus()
    }
  }, [open])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
    if (e.key !== 'Tab' || !box.current) return
    const f = [...box.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input, textarea, select, [tabindex]:not([tabindex="-1"])')]
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  if (typeof document === 'undefined') return null
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4" onKeyDown={onKeyDown}>
          <motion.div className="absolute inset-0 bg-black/25 dark:bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} onClick={onClose} />
          <motion.div
            ref={box}
            role={role}
            aria-modal="true"
            aria-labelledby={`${id}-t`}
            aria-describedby={children ? `${id}-b` : undefined}
            className="relative w-full max-w-[400px]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.98, transition: { duration: 0.1 } }}
            transition={{ duration: 0.2, ease: ease.out }}
          >
            <DialogPanel title={title} titleId={`${id}-t`} bodyId={`${id}-b`} actions={actions}>
              {children}
            </DialogPanel>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

/** The confirm pattern: Cancel gets focus, the dangerous action sits last. */
export function Confirm({ open, onClose, onConfirm, title, body, action }: { open: boolean; onClose: () => void; onConfirm: () => void; title: string; body: ReactNode; action: string }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      role="alertdialog"
      title={title}
      actions={
        <>
          <Button data-autofocus onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm()
              onClose()
            }}
          >
            {action}
          </Button>
        </>
      }
    >
      {body}
    </Dialog>
  )
}
