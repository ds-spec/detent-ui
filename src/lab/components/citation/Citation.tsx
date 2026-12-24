'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRightIcon, WarningIcon } from '@phosphor-icons/react'
import { Layer, fill, frameOf, inFrame, originOf, place, useHost, useReposition } from '../../lib/layer'
import type { Side } from '../../lib/layer'

export type CitationSource = {
  title: string
  where?: string
  app?: string
  icon?: ReactNode
  href?: string
  lines: string[]
  hit: number
  line?: number
  of?: number
}

export type CitationProps = {
  n: number
  source: CitationSource | null
  children: ReactNode
  searched?: string
  reason?: string
  checkLabel?: string
  onCheck?: () => void
  onRemove?: () => void
  side?: 'top' | 'bottom'
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

const W = 328
const EASE = [0.23, 1, 0.32, 1] as const
const FLOAT = '0 0 0 0.5px light-dark(rgb(0 0 0 / 0.07), rgb(255 255 255 / 0.1)), 0 8px 40px light-dark(rgb(0 0 0 / 0.05), rgb(0 0 0 / 0.3)), 0 12px 32px -16px light-dark(rgb(0 0 0 / 0.15), rgb(0 0 0 / 0.5))'
const INK3 = 'text-[color-mix(in_oklab,var(--ink)_50%,transparent)]'
const INK4 = 'text-[color-mix(in_oklab,var(--ink)_32%,transparent)]'
const WELL = 'rounded-[7px] bg-[light-dark(#f7f7f8,rgb(255_255_255/0.03))] shadow-[inset_0_0_0_0.5px_light-dark(rgb(0_0_0/0.05),rgb(255_255_255/0.06))]'
const BUTTON = 'inline-flex h-7 items-center justify-center rounded-[6px] px-2.5 text-[12px] font-medium outline-none transition-colors focus-visible:shadow-[0_0_0_1.5px_var(--accent)] pointer-coarse:h-9'
const SECONDARY = `${BUTTON} bg-[light-dark(#fff,rgb(255_255_255/0.06))] text-ink shadow-[0_0_0_0.5px_light-dark(rgb(0_0_0/0.12),rgb(255_255_255/0.12)),0_1px_1px_light-dark(rgb(0_0_0/0.04),transparent)] hover:bg-[light-dark(#f4f4f5,rgb(255_255_255/0.1))]`
const GHOST = `${BUTTON} text-ink-2 hover:bg-[color-mix(in_oklab,var(--ink)_6%,transparent)] hover:text-ink`

export function Citation({ n, source, children, searched, reason, checkLabel = 'Check again', onCheck, onRemove, side = 'top', open: controlled, defaultOpen = false, onOpenChange }: CitationProps) {
  const reduce = useReducedMotion()
  const { contained, frame } = useHost()
  const [own, setOwn] = useState(defaultOpen)
  const open = controlled ?? own
  const [pos, setPos] = useState<{ x: number; y: number; side: Side; arrow: number } | null>(null)
  const chip = useRef<HTMLButtonElement>(null)
  const claim = useRef<HTMLSpanElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const closing = useRef(false)
  const missing = !source

  const set = (next: boolean) => {
    if (controlled === undefined) setOwn(next)
    if (next !== open) onOpenChange?.(next)
  }
  const show = (wait = 40) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => set(true), wait)
  }
  const hide = (wait = 160) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => set(false), wait)
  }

  const reposition = () => {
    const a = chip.current?.getBoundingClientRect()
    if (!a) return
    const c = claim.current?.getBoundingClientRect() ?? a
    const top = Math.min(a.top, c.top)
    const f = frameOf(frame)
    const h = card.current?.offsetHeight ?? 180
    setPos(place(inFrame({ left: a.left, top, width: a.width, height: Math.max(a.bottom, c.bottom) - top }, f), { w: W, h }, f, side, 'center', 6))
  }

  useLayoutEffect(() => {
    if (!open) return
    reposition()
    const id = requestAnimationFrame(reposition)
    return () => cancelAnimationFrame(id)
  }, [open])
  useReposition(open, reposition)

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      clearTimeout(timer.current)
      set(false)
      // Focus goes back to the number without opening the card again.
      closing.current = true
      chip.current?.focus()
      closing.current = false
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  useEffect(() => () => clearTimeout(timer.current), [])

  const wash = missing
    ? 'light-dark(color-mix(in oklab, var(--warn) 18%, transparent), color-mix(in oklab, var(--warn) 26%, transparent))'
    : 'light-dark(color-mix(in oklab, var(--accent) 13%, transparent), color-mix(in oklab, var(--accent) 28%, transparent))'
  const below = pos?.side === 'bottom'

  return (
    <>
      <span
        ref={claim}
        onPointerEnter={() => show()}
        onPointerLeave={() => hide()}
        className={`rounded-[3px] transition-[background-color,color] duration-100 [box-decoration-break:clone] ${missing ? 'underline decoration-[var(--warn)] decoration-dotted decoration-[1.5px] underline-offset-[3px]' : ''}`}
        style={{ background: open ? wash : 'transparent', color: open ? 'var(--ink)' : undefined }}
      >
        {children}
      </span>
      <button
        ref={chip}
        type="button"
        aria-expanded={open}
        aria-label={missing ? 'No source for this claim' : `Source ${n}: ${source.title}`}
        onPointerEnter={() => show(0)}
        onPointerLeave={() => hide()}
        onFocus={() => {
          if (!closing.current) show(0)
        }}
        onBlur={(e) => {
          if (!card.current?.contains(e.relatedTarget as Node)) hide(0)
        }}
        onKeyDown={(e) => {
          const first = card.current?.querySelector<HTMLElement>('a,button')
          if (e.key === 'Tab' && !e.shiftKey && open && first) {
            e.preventDefault()
            first.focus()
          }
        }}
        className={`relative mx-[2px] inline-grid h-4 min-w-4 -translate-y-px place-items-center rounded-[4px] px-1 align-middle font-sans text-[10px] leading-none font-medium tracking-normal outline-none transition-[background-color,color,box-shadow] duration-150 focus-visible:shadow-[0_0_0_1.5px_var(--accent)] ${
          missing
            ? open
              ? 'bg-[var(--warn)] text-[#1a1203]'
              : 'bg-[color-mix(in_oklab,var(--warn)_20%,transparent)] text-[var(--warn-ink)]'
            : open
              ? 'bg-ink text-[var(--surface)]'
              : 'bg-[color-mix(in_oklab,var(--ink)_7%,transparent)] text-ink-2 hover:bg-[color-mix(in_oklab,var(--ink)_12%,transparent)]'
        }`}
      >
        {missing ? '?' : n}
      </button>
      <Layer>
        <div className={`${fill(contained)} pointer-events-none z-[200]`}>
          <AnimatePresence>
            {open && (
              <motion.div
                ref={card}
                role="dialog"
                aria-label={missing ? 'No source' : source.title}
                onPointerEnter={() => show(0)}
                onPointerLeave={() => hide()}
                onBlur={(e) => {
                  if (!card.current?.contains(e.relatedTarget as Node) && e.relatedTarget !== chip.current) hide(0)
                }}
                initial={reduce ? false : { opacity: 0, scale: 0.96, y: below ? -4 : 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.98, transition: { duration: reduce ? 0 : 0.1 } }}
                transition={{ duration: reduce ? 0 : 0.13, ease: EASE }}
                className="pointer-events-auto absolute top-0 left-0 overflow-hidden rounded-[10px] bg-[light-dark(#fff,#1c1c1f)] text-left"
                style={{ left: pos?.x ?? 0, top: pos?.y ?? 0, width: W, maxWidth: 'calc(100vw - 16px)', boxShadow: FLOAT, transformOrigin: pos ? originOf(pos.side, pos.arrow) : 'center', visibility: pos ? 'visible' : 'hidden' }}
              >
                {missing ? (
                  <>
                    <div className="flex items-center gap-2 px-3.5 pt-3">
                      <span className="grid size-5 place-items-center rounded-[5px] bg-[color-mix(in_oklab,var(--warn)_16%,transparent)]">
                        <WarningIcon size={12} weight="fill" className="text-[var(--warn)]" />
                      </span>
                      <span className="text-[13px] font-medium tracking-[-0.006em] text-ink">No source found</span>
                    </div>
                    {(searched || reason) && (
                      <div className={`mx-1 mt-2.5 px-2.5 py-2 text-[12px] leading-[18px] ${WELL}`}>
                        {searched && (
                          <>
                            <span className={INK3}>Searched </span>
                            <span className="font-[450] text-ink">{searched}</span>
                            <span className={INK3}>.</span>
                          </>
                        )}
                        {reason && <span className={INK3}>{searched ? ' ' : ''}{reason}</span>}
                      </div>
                    )}
                    {(onCheck || onRemove) && (
                      <div className="flex gap-1.5 p-2 pt-2.5">
                        {onCheck && (
                          <button type="button" onClick={onCheck} className={`flex-1 ${SECONDARY}`}>
                            {checkLabel}
                          </button>
                        )}
                        {onRemove && (
                          <button type="button" onClick={onRemove} className={onCheck ? GHOST : `flex-1 ${SECONDARY}`}>
                            Remove claim
                          </button>
                        )}
                      </div>
                    )}
                    {!onCheck && !onRemove && <div className="h-3" />}
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2.5 px-3.5 pt-3">
                      {source.icon && <span className="grid size-5 shrink-0 place-items-center">{source.icon}</span>}
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13px] leading-[18px] font-medium tracking-[-0.006em] text-ink">{source.title}</div>
                        {source.where && <div className={`truncate text-[12px] leading-4 ${INK3}`}>{source.where}</div>}
                      </div>
                      <span className={`tnum mt-px inline-flex h-[18px] items-center rounded-[4px] bg-[color-mix(in_oklab,var(--ink)_5%,transparent)] px-1.5 text-[11px] font-[450] ${INK3}`}>{n}</span>
                    </div>
                    <div className={`mx-1 mt-2.5 overflow-hidden py-1.5 ${WELL}`}>
                      {source.lines.map((l, i) => {
                        const hit = i === source.hit
                        const num = (source.line ?? source.hit + 1) - source.hit + i
                        return (
                          <div key={i} className="relative flex text-[12px] leading-[18px]">
                            {hit && (
                              <motion.span
                                aria-hidden
                                className="absolute inset-0 origin-left bg-[color-mix(in_oklab,var(--accent)_9%,transparent)]"
                                initial={reduce ? false : { scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: reduce ? 0 : 0.32, delay: reduce ? 0 : 0.05, ease: EASE }}
                              />
                            )}
                            {hit && <span aria-hidden className="absolute inset-y-0 left-0 w-[2px] bg-[var(--accent)]" />}
                            <span className={`tnum relative w-9 shrink-0 pr-2.5 text-right text-[11px] tracking-[-0.01em] ${hit ? 'text-[var(--accent)]' : INK4}`}>{num}</span>
                            <span className={`relative min-w-0 flex-1 py-px pr-2.5 ${hit ? 'font-[450] text-ink' : INK3}`}>{l}</span>
                          </div>
                        )
                      })}
                    </div>
                    <div className="flex h-9 items-center justify-between gap-3 px-3.5 text-[12px]">
                      {source.href ? (
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noreferrer"
                          className="-mx-1.5 inline-flex h-6 min-w-0 items-center gap-1 rounded-[6px] px-1.5 font-[450] text-ink outline-none hover:bg-[color-mix(in_oklab,var(--ink)_5%,transparent)] focus-visible:shadow-[0_0_0_1.5px_var(--accent)]"
                        >
                          <span className="truncate">{source.app ? `Open in ${source.app}` : 'Open source'}</span>
                          <ArrowUpRightIcon size={11} className={`shrink-0 ${INK3}`} />
                        </a>
                      ) : (
                        <span className={INK3}>{source.app ?? ''}</span>
                      )}
                      <span className={`tnum shrink-0 ${INK4}`}>{source.of ? `${source.of} lines` : 'Quoted exactly'}</span>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Layer>
    </>
  )
}
