'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Play } from '@/lab/icons'
import { statesOf } from '@/catalog/states'
import type { PinState, PinTone } from '@/catalog/states'
import { pinState, usePinnedState } from '../pinned'

const TONE: Record<PinTone, string> = { live: 'var(--accent)', warn: 'var(--warn)', done: 'var(--ok)', rest: 'var(--ink-3)', danger: 'var(--danger)' }
const PILL = 'absolute inset-0 rounded-[6px] bg-surface shadow-[0_0_0_0.5px_var(--line-strong),0_1px_2px_rgb(0_0_0/0.06)]'
const CHIP = 'ring-focus relative flex h-7 shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 text-[12px] outline-none'
const DEMO_LINE = 'Plays the demo from the start'

type Group = { label: string; list: PinState[] }

function groupsOf(list: PinState[]): Group[] {
  const out: Group[] = []
  for (const s of list) {
    const last = out[out.length - 1]
    if (last && last.label === s.group) last.list.push(s)
    else out.push({ label: s.group ?? '', list: [s] })
  }
  return out
}

function Dot({ tone }: { tone?: PinTone }) {
  if (!tone) return null
  return <span className="relative size-1.5 shrink-0 rounded-full" style={{ background: TONE[tone] }} />
}

const pick = (e: MouseEvent, id: string | null) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
  e.preventDefault()
  pinState(id)
}

export function States({ id, className = '' }: { id: string; className?: string }) {
  const list = statesOf(id)
  const { state } = usePinnedState(list.map((s) => s.id))
  const pill = useId()
  const reduce = useReducedMotion()
  const row = useRef<HTMLDivElement>(null)
  const seen = useRef(false)
  const grouped = list.some((s) => s.group)
  const groups = grouped ? groupsOf(list) : []
  const current = list.find((s) => s.id === state)
  const [chosen, setChosen] = useState<string | null>(null)
  const [edge, setEdge] = useState({ l: false, r: false })
  const measure = () => {
    const nav = row.current
    if (!nav) return
    const l = nav.scrollLeft > 2
    const r = nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 2
    setEdge((e) => (e.l === l && e.r === r ? e : { l, r }))
  }
  useEffect(() => {
    const nav = row.current
    if (!nav) return
    const ro = new ResizeObserver(measure)
    ro.observe(nav)
    if (nav.firstElementChild) ro.observe(nav.firstElementChild)
    return () => ro.disconnect()
  })
  const open = current?.group ?? chosen ?? groups[0]?.label

  useLayoutEffect(() => {
    const nav = row.current
    const on = nav?.querySelector<HTMLElement>('[aria-current]')
    if (!nav || !on) return
    const left = on.offsetLeft
    if (left < nav.scrollLeft + 24 || left + on.offsetWidth > nav.scrollLeft + nav.clientWidth - 24) nav.scrollTo({ left: Math.max(0, left - 40), behavior: reduce || !seen.current ? 'auto' : 'smooth' })
    if (state) seen.current = true
    measure()
  }, [state, open, reduce])

  if (!list.length) return null

  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 520, damping: 40 }

  const keys = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const ids = [null, ...list.map((s) => s.id)]
    const i = ids.indexOf(state)
    const next = ids[(i + (e.key === 'ArrowRight' ? 1 : -1) + ids.length) % ids.length]
    pinState(next)
    requestAnimationFrame(() => row.current?.querySelector<HTMLElement>('[aria-current]')?.focus())
  }

  const chip = (s: PinState): ReactNode => {
    const on = s.id === state
    return (
      <a key={s.id} href={`?state=${s.id}`} aria-current={on ? 'true' : undefined} title={s.line} onClick={(e) => pick(e, s.id)} className={CHIP}>
        {on && <motion.span layoutId={pill} transition={spring} className={PILL} />}
        <Dot tone={s.tone} />
        <span className={`relative transition-colors duration-150 ${on ? 'font-medium text-ink' : 'text-ink-2 hover:text-ink'}`}>{s.label}</span>
      </a>
    )
  }

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div ref={row} role="navigation" aria-label="Open the demo on one state" onKeyDown={keys}
        onScroll={measure}
        style={{ maskImage: edge.l || edge.r ? `linear-gradient(to right, ${edge.l ? 'transparent, #000 40px' : '#000'}, ${edge.r ? '#000 calc(100% - 40px), transparent' : '#000'})` : undefined }}
        className="relative flex items-center gap-0.5 overflow-x-auto rounded-[8px] bg-surface-2 p-0.5 [scrollbar-width:none]"
      >
        <a href="?" aria-current={state === null ? 'true' : undefined} onClick={(e) => pick(e, null)} className={CHIP}>
          {state === null && <motion.span layoutId={pill} transition={spring} className={PILL} />}
          <Play size={11} className={`relative ${state === null ? 'text-ink' : 'text-ink-2'}`} />
          <span className={`relative font-medium ${state === null ? 'text-ink' : 'text-ink-2 hover:text-ink'}`}>Demo</span>
        </a>
        <span aria-hidden className="mx-1 h-4 w-px shrink-0 bg-line-strong" />
        {!grouped && list.map(chip)}
        {groups.map((g) =>
          g.label === open ? (
            <motion.div key={g.label} layout={!reduce} transition={spring} className="flex shrink-0 items-center gap-0.5 rounded-[6px] bg-[color-mix(in_oklch,var(--ink)_4%,transparent)] pl-2">
              <span className="mr-0.5 text-[11px] text-ink-3">{g.label}</span>
              {g.list.map(chip)}
            </motion.div>
          ) : (
            <motion.button
              key={g.label}
              layout={!reduce}
              transition={spring}
              type="button"
              aria-label={`${g.label}: ${g.list.map((s) => s.label).join(', ')}`}
              onClick={() => {
                setChosen(g.label)
                pinState(g.list[0].id)
              }}
              className={`${CHIP} text-ink-2 hover:text-ink`}
            >
              <span className="flex -space-x-0.5">
                {g.list.map((s) => (
                  <span key={s.id} className="size-1.5 rounded-full shadow-[0_0_0_1px_var(--surface-2)]" style={{ background: s.tone ? TONE[s.tone] : 'var(--ink-3)' }} />
                ))}
              </span>
              {g.label}
              {g.list.length > 1 && <span className="text-ink-3">{g.list.length}</span>}
            </motion.button>
          ),
        )}
      </div>
      <p aria-live="polite" className="px-1 text-[12px] leading-[18px] text-ink-3 sm:truncate">
        {current?.line ?? DEMO_LINE}
      </p>
    </div>
  )
}
