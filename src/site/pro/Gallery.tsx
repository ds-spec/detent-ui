'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { PRO_BLOCKS } from '@/catalog/effort'
import { ENTRIES } from '@/catalog/meta'
import { PRO_COMPONENTS } from '@/catalog/pro'
import { TEMPLATES } from '@/catalog/templates'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from '@/lab/icons'
import { InPlay } from '@/lab/blocks/kit/director'
import { Piece } from '@/site/home/long/Home'
import { Tabs } from '@/site/home/long/parts'
import { BlockPiece, TemplatePiece } from '@/site/library/Library'
import { BuyTerms, priceWith, usePromo } from '@/site/Promo'
import { useChoice } from '@/site/pro/Buy'
import { buttonLook } from '@/ui/look'

type Item = { id: string; name: string; line: string; href: string; piece: () => ReactNode }

const SCREEN_FIRST = ['task-to-merge', 'evals', 'data-table', 'onboarding', 'settings', 'agent-chat', 'voice-mode', 'support-inbox', 'code-review', 'calendar']
const rank = (id: string) => (SCREEN_FIRST.includes(id) ? SCREEN_FIRST.indexOf(id) : SCREEN_FIRST.length)
const SCREENS = [...PRO_BLOCKS].sort((a, b) => rank(a.id) - rank(b.id))
const APP_FIRST = [...TEMPLATES].sort((a, b) => Number(b.form === 'app') - Number(a.form === 'app'))

const SHELVES = {
  templates: {
    label: 'Templates',
    items: (): Item[] => APP_FIRST.map((t) => ({ id: t.id, name: t.name, line: t.pitch, href: `/templates/${t.id}`, piece: () => <TemplatePiece id={t.id} /> })),
  },
  screens: {
    label: 'Screens',
    items: (): Item[] => SCREENS.map((b) => ({ id: b.id, name: b.name, line: b.line, href: `/blocks/${b.id}`, piece: () => <BlockPiece id={b.id} /> })),
  },
  components: {
    label: 'Components',
    items: (): Item[] =>
      PRO_COMPONENTS.map((id) => ENTRIES.find((e) => e.id === id))
        .filter((e) => !!e)
        .map((e) => ({ id: e.id, name: e.name, line: e.short ?? e.line, href: `/components/${e.id}`, piece: () => <Piece id={e.id} max={1} /> })),
  },
} as const
type Shelf = keyof typeof SHELVES

const DWELL = 9000

/** Every Pro piece on one lit stage, playing through on its own like a keynote, with a chapter rail to jump. */
export function Gallery() {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState<Shelf>('templates')
  const items = SHELVES[tab].items()
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const [seen, setSeen] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLOListElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const it = items[Math.min(index, items.length - 1)]
  const playing = !reduce && seen && !held && items.length > 1

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(!!e?.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const bar = fill.current
    if (!playing) {
      if (bar) bar.style.transform = held ? bar.style.transform : 'scaleX(0)'
      return
    }
    let start = performance.now()
    let raf = 0
    const go = (now: number) => {
      if (document.hidden) start += 16
      const t = Math.min(1, (now - start) / DWELL)
      if (fill.current) fill.current.style.transform = `scaleX(${t})`
      if (t >= 1) setIndex((i) => (i + 1) % items.length)
      else raf = requestAnimationFrame(go)
    }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [playing, index, tab, items.length, held])

  useEffect(() => {
    const r = rail.current
    const on = r?.querySelector<HTMLElement>('[aria-current="true"]')
    if (!r || !on) return
    const left = on.offsetLeft - r.clientWidth / 2 + on.clientWidth / 2
    r.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }, [index, tab, reduce])

  const pickTab = (v: Shelf) => {
    setTab(v)
    setIndex(0)
  }
  const step = (d: number) => setIndex((i) => (i + d + items.length) % items.length)

  return (
    <div>
      <Tabs
        label="Everything in Pro"
        value={tab}
        onChange={(v) => pickTab(v as Shelf)}
        items={(Object.keys(SHELVES) as Shelf[]).map((k) => ({ id: k, label: `${SHELVES[k].label} ${SHELVES[k].items().length}` }))}
      />

      <div
        ref={stage}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocusCapture={() => setHeld(true)}
        onBlurCapture={() => setHeld(false)}
        className="relative mt-8 overflow-hidden rounded-[12px] bg-[#f1f1f2] shadow-[var(--card-edge),0_40px_80px_-48px_rgb(0_0_0/0.5)] sm:rounded-[12px] dark:bg-[#0a0a0b]"
      >

        <div className="relative flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
          <p className="flex min-w-0 items-center gap-2 rounded-full bg-[color-mix(in_oklch,var(--surface)_72%,transparent)] py-1 pl-1 pr-3 text-[12.5px] text-ink-2 shadow-[0_0_0_1px_var(--line)] backdrop-blur-md">
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1.5 text-[11px] font-medium tabular-nums text-surface">{String(index + 1).padStart(2, '0')}</span>
            <span className="tabular-nums text-ink-3">of {items.length}</span>
            <span aria-hidden className="text-[var(--quiet)]">·</span>
            <span className="truncate">{SHELVES[tab].label}</span>
          </p>
          <div className="flex shrink-0 items-center gap-1.5">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                aria-label={d < 0 ? 'Previous' : 'Next'}
                onClick={() => step(d)}
                className="ring-focus grid size-9 place-items-center rounded-full bg-[color-mix(in_oklch,var(--surface)_72%,transparent)] text-ink-2 shadow-[0_0_0_1px_var(--line)] backdrop-blur-md transition-[color,transform] duration-150 hover:text-ink active:scale-95"
              >
                {d < 0 ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mx-2 mt-3 aspect-[5/4] overflow-hidden rounded-[12px] sm:mx-4 sm:aspect-[16/10] lg:mx-auto lg:aspect-auto lg:h-[700px] lg:w-[min(1100px,calc(100%-32px))] lg:rounded-[12px]">
          <AnimatePresence initial={false} mode="popLayout">
            {it && (
              <motion.div
                key={`${tab}-${it.id}`}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.01, filter: 'blur(6px)' }}
                transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-0"
              >
                <InPlay.Provider value={true}>{it.piece()}</InPlay.Provider>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {it && (
          <div className="relative mx-1 mb-1 mt-2 flex flex-col gap-3 rounded-[8px] bg-white p-4 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_10px_30px_-18px_rgb(0_0_0/0.25)] dark:bg-[#131315] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_0_0_1px_rgb(255_255_255/0.07)] sm:mx-4 sm:mb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:rounded-[12px] sm:py-3.5 sm:pl-5 sm:pr-3.5">
            <AnimatePresence initial={false} mode="wait">
              <motion.div key={`${tab}-${it.id}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: reduce ? 0 : 0.22 }} className="min-w-0">
                <p className="text-[17px] tracking-[-0.02em] text-ink">{it.name}</p>
                <p className="mt-0.5 line-clamp-2 max-w-[640px] text-[13.5px] leading-5 text-ink-3 sm:line-clamp-1">{it.line}</p>
              </motion.div>
            </AnimatePresence>
            <div className="flex shrink-0 items-center gap-1.5">
              <Link href={it.href} {...buttonLook({ variant: 'secondary', size: 'md' })}>
                Try it
                <ArrowUpRight size={12} />
              </Link>
              <BuyHere />
            </div>
          </div>
        )}
      </div>

      <ol ref={rail} aria-label={SHELVES[tab].label} className="relative mt-4 flex gap-1.5 overflow-x-auto px-1 py-1 [scrollbar-width:none] sm:justify-center sm:flex-wrap">
        {items.map((x, i) => {
          const on = i === index
          return (
            <li key={x.id} aria-current={on} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                className={`ring-focus relative flex h-9 items-center gap-2 overflow-hidden rounded-full pl-2.5 pr-3.5 text-[13px] transition-[background-color,color,box-shadow] duration-200 ${on ? 'bg-surface text-ink shadow-[var(--card-edge)]' : 'text-ink-3 hover:bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] hover:text-ink'}`}
              >
                <span className={`text-[11px] tabular-nums ${on ? 'text-accent' : 'text-[var(--quiet)]'}`}>{String(i + 1).padStart(2, '0')}</span>
                {x.name}
                {on && <span ref={fill} aria-hidden className="absolute inset-x-3 bottom-[3px] h-[2px] origin-left scale-x-0 rounded-full bg-accent" />}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function BuyHere() {
  const { plan, buyable } = useChoice()
  const promo = usePromo()
  if (!buyable) return null
  return (
    <a href={plan.href} data-cta="pro-gallery" {...buttonLook({ variant: 'primary', size: 'md', trail: true, extra: 'group/buy' })}>
      Get all of Pro, ${priceWith(promo, plan.price)} once
      <ArrowRight size={13} className="transition-transform duration-150 group-hover/buy:translate-x-0.5" />
    </a>
  )
}

/** The hero says what you get, by count, and what it costs. */
export function ProHero() {
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="focus-in text-[clamp(36px,4.6vw,68px)] font-normal leading-[1.03] tracking-[-0.055em] text-ink">
        Every Pro screen for your AI product.
        <span className="block text-quiet">Designed, working, yours.</span>
      </h1>
      <p className="rise mt-6 max-w-[600px] text-balance text-[16px] leading-[1.6] text-ink-3" style={{ animationDelay: '120ms' }}>
        {PRO_BLOCKS.length} whole screens (agent chat with approvals, run traces, evals, support inbox, voice, onboarding, settings), {ENTRIES.length} components and an AI app template. Your coding agent installs them into your React project as code you own.
      </p>
    </div>
  )
}

/** What one payment buys, said plainly, right under the button. */
const ANSWERS: [string, string, string][] = [
  ['One payment.', 'Not a subscription. Updates for life.', 'Pay once, updates for life'],
  ['Your stack.', 'React 19 + Tailwind v4, via the shadcn CLI.', 'React 19 + Tailwind v4'],
  ['Your design.', 'Reads your shadcn theme, light and dark.', 'Takes your shadcn theme'],
  ['Your code.', 'Source in your repo. Change anything.', 'Source in your repo'],
  ['Client work.', 'Unlimited projects, commercial included.', 'Client work included'],
  ['Try first.', 'Every Pro screen runs live on this site.', 'Every screen runs live here'],
]

export function Terms() {
  return (
    <div className="mt-6 flex flex-col items-center gap-5 px-2 text-center">
      <ul className="grid w-full max-w-[880px] grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-2.5 text-left text-[13px] leading-[1.5] text-ink-3 sm:grid-cols-2 lg:grid-cols-3">
        {ANSWERS.map(([lead, rest, short]) => (
          <li key={lead} className="flex gap-2">
            <Check size={14} className="mt-[3px] shrink-0 text-ink-2" />
            <span>
              <span className="sm:hidden">{short}</span>
              <span className="hidden sm:inline">
                <span className="font-medium text-ink">{lead}</span> {rest}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <BuyTerms />
    </div>
  )
}
