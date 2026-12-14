'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { InPlay } from '@/lab/blocks/kit/director'
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@/lab/icons'
import { BLOCK_ORDER } from '@/catalog/blocks'
import { ENTRIES } from '@/catalog/meta'
import { PRO_COMPONENTS, isProBlock } from '@/catalog/pro'
import { TEMPLATES } from '@/catalog/templates'
import { BlockPiece } from '../library/Library'
import { useNear, useScrolling, useSeen } from '../near'
import { wellOf } from '../wells'
import type { Tone } from '../home/lights'

/* Everything Pro holds. The screens are the thing a buyer pays for, so they run live in one strip, each mounting only
   when near and playing only while seen. Components and templates follow by name, each a link to its live page.
   Counts come from the catalog. */
const KIND_TONE: Record<string, Tone> = { app: 'blue', flow: 'violet', section: 'amber' }
/* The AI screens lead, since they are what Pro is for; any screen not named here follows in library order. */
const LEAD = ['support-inbox', 'agent-chat', 'agent-dashboard', 'evals', 'task-to-merge', 'workflow', 'voice-session', 'code-review', 'onboarding']
const rank = (id: string) => (LEAD.includes(id) ? LEAD.indexOf(id) : LEAD.length)
const SCREENS = BLOCK_ORDER.filter((b) => isProBlock(b.id)).sort((a, b) => rank(a.id) - rank(b.id))
const name = new Map(ENTRIES.map((e) => [e.id, e.name]))
const COMPONENTS = PRO_COMPONENTS.map((id) => ({ name: name.get(id) ?? id, href: `/components/${id}` }))

const ICON_BUTTON =
  'ring-focus flex size-8 items-center justify-center rounded-[6px] text-ink-3 transition-[background-color,color,transform] duration-150 hover:bg-[color-mix(in_oklch,var(--ink)_6%,transparent)] hover:text-ink active:scale-[0.96]'

export function Everything() {
  const strip = useRef<HTMLUListElement>(null)
  const page = (dir: 1 | -1) => {
    const el = strip.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <Label text="Screens" n={SCREENS.length} />
        <div className="hidden items-center gap-1 sm:flex">
          <button type="button" aria-label="Earlier screens" onClick={() => page(-1)} className={ICON_BUTTON}>
            <ArrowLeft size={15} />
          </button>
          <button type="button" aria-label="More screens" onClick={() => page(1)} className={ICON_BUTTON}>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
      <ul
        ref={strip}
        aria-label="Pro screens"
        className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {SCREENS.map((b) => (
          <li key={b.id} className="w-[82%] shrink-0 snap-start sm:w-[400px]">
            <ScreenTile id={b.id} name={b.name} line={b.short} tone={KIND_TONE[b.kind] ?? 'blue'} />
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] lg:gap-10">
        <Names label="Components" items={COMPONENTS} cols="columns-2 lg:columns-3" />
        <Names label="Templates" items={TEMPLATES.map((t) => ({ name: t.name, href: `/templates/${t.id}` }))} cols="" />
      </div>
    </div>
  )
}

function Label({ text, n }: { text: string; n: number }) {
  return (
    <p className="flex items-baseline gap-2 text-[13px] text-ink-3">
      {text}
      <span className="tnum text-quiet">{n}</span>
    </p>
  )
}

/** One Pro screen, live and scaled into a tile. The same frame the blocks library uses, so it reads as the real piece. */
function ScreenTile({ id, name, line, tone }: { id: string; name: string; line: string; tone: Tone }) {
  const box = useRef<HTMLAnchorElement>(null)
  const near = useNear(box, '0px 400px', '0px 800px')
  const seen = useSeen(box)
  const scrolling = useScrolling()
  return (
    <Link
      ref={box}
      href={`/blocks/${id}`}
      data-cta="pro-everything-screen"
      className="ring-focus group/tile block rounded-[12px] bg-[var(--mount)] p-1 shadow-[0_0_0_1px_var(--line)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_var(--line-strong)]"
    >
      <div className="relative isolate aspect-[4/3] overflow-clip rounded-[8px] shadow-[0_0_0_1px_var(--line)]" style={{ background: wellOf(tone) }}>
        <div aria-hidden inert className="pointer-events-none absolute inset-0 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.2,0.9,0.25,1)] group-hover/tile:scale-[1.025]">
          {near && (
            <InPlay.Provider value={seen && !scrolling}>
              <BlockPiece id={id} />
            </InPlay.Provider>
          )}
        </div>
      </div>
      <div className="flex items-start gap-3 px-2.5 pb-2 pt-3">
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] text-ink">{name}</span>
          <span className="mt-0.5 block truncate text-[13px] text-ink-3">{line}</span>
        </span>
        <ArrowUpRight size={13} className="mt-1 shrink-0 text-ink-3 opacity-0 transition-[opacity,transform] duration-200 group-hover/tile:-translate-y-px group-hover/tile:translate-x-px group-hover/tile:opacity-100" />
      </div>
    </Link>
  )
}

function Names({ label, items, cols }: { label: string; items: { name: string; href: string }[]; cols: string }) {
  return (
    <div className="min-w-0">
      <Label text={label} n={items.length} />
      <div aria-hidden className="mt-3 h-px bg-[var(--line)]" />
      <ul className={`mt-3 gap-x-6 sm:gap-x-8 ${cols}`}>
        {items.map((it) => (
          <li key={it.href} className="break-inside-avoid">
            <Link href={it.href} className="ring-focus -mx-1 flex h-9 items-center rounded-[6px] px-1 text-[15px] tracking-[-0.009em] text-ink-2 transition-colors duration-150 hover:text-ink">
              {it.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
