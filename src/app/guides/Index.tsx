'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'
import Link from 'next/link'
import type { Guide } from '@/catalog/guides'
import { ChevronDown, Search } from '@/lab/icons'
import { ART } from './Art'

/* /guides, after Vercel: the home page's hero (a big title left, one lit object in the middle, a short list right),
   then a search row, then the bento of cards with a drawn moment top right and the words bottom left. */

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

/* The Detent mark as the hero's one object, lit like Vercel's triangle: ink with a soft top light, a halo behind it,
   a shadow on the floor. Hover clicks the half-disc into place, as the logo does in the header. */
function LitMark() {
  return (
    <div className="group/m relative mx-auto grid size-[clamp(180px,20vw,260px)] place-items-center">
      <span aria-hidden className="absolute inset-[-28%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.95),rgb(255_255_255/0.5)_45%,transparent)] dark:bg-[radial-gradient(closest-side,rgb(255_255_255/0.08),transparent)]" />
      <span aria-hidden className="absolute bottom-[2%] left-1/2 h-[9%] w-[62%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-[14px] dark:bg-black/60" />
      <svg viewBox="0 0 24 24" className="relative w-[78%] overflow-visible drop-shadow-[0_18px_24px_rgb(0_0_0/0.18)]" aria-hidden>
        <defs>
          <linearGradient id="mark-face" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#3d3d42" />
            <stop offset="0.45" stopColor="#151517" />
            <stop offset="1" stopColor="#050505" />
          </linearGradient>
          {/* soft light across the face from the top left */}
          <radialGradient id="mark-sheen" cx="0.2" cy="0" r="0.9">
            <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.04" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          {/* light mode's glass edge: all the way round, brightest on top, still there at the foot */}
          <linearGradient id="mark-edge" x1="0" y1="0" x2="0.25" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0.38" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.2" />
          </linearGradient>
          {/* the bevel: bright along the top edge, gone by the middle */}
          <linearGradient id="mark-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.8" />
            <stop offset="0.22" stopColor="#fff" stopOpacity="0.12" />
            <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="mark-in-0">
            <rect x="3.75" y="3" width="5.5" height="18" rx="1.1" />
          </clipPath>
          <clipPath id="mark-in-1">
            <path d="M11.25 3a9 9 0 0 1 0 18z" />
          </clipPath>
        </defs>
        {[
          <rect key="bar" x="3.75" y="3" width="5.5" height="18" rx="1.1" />,
          <path key="disc" d="M11.25 3a9 9 0 0 1 0 18z" />,
        ].map((shape, i) => {
          const layers = (
            <>
              {/* light mode: a dark hairline outside, then the glass edge inside it, so the mark reads as a finished object */}
              <g className="dark:hidden" stroke="rgb(0 0 0 / 0.7)" strokeWidth="0.3" fill="none">{shape}</g>
              <g fill="url(#mark-face)">{shape}</g>
              <g fill="url(#mark-sheen)">{shape}</g>
              <g className="hidden dark:inline" fill="none" stroke="url(#mark-rim)" strokeWidth="0.16">{shape}</g>
              <g className="dark:hidden" fill="none" stroke="url(#mark-edge)" strokeWidth="0.4" clipPath={`url(#mark-in-${i})`}>{shape}</g>
            </>
          )
          return i === 0 ? (
            <g key={i}>{layers}</g>
          ) : (
            <g key={i} className="transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover/m:translate-x-[0.7px]">
              {layers}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function Hero() {
  return (
    <section className="grid items-center gap-10 py-10 md:grid-cols-[1fr_auto_1fr] md:py-16">
      <div>
        <h1 className="text-[clamp(40px,4.4vw,60px)] font-normal leading-[1.02] tracking-[-0.055em] text-ink">
          Guides to
          <br />
          AI product UI
        </h1>
        <p className="mt-5 max-w-[340px] text-[15px] leading-[1.6] text-ink-3">The hard parts of an AI product in React, from what we learned building Detent.</p>
      </div>
      <LitMark />
      <div aria-hidden className="hidden md:block" />
    </section>
  )
}

/* The row above the cards, after Vercel's blog: topic pills, a sort toggle and a small search, on the header's 9px corners. */
function Pills({ topics, topic, setTopic }: { topics: string[]; topic: string; setTopic: (t: string) => void }) {
  return (
    <div role="tablist" aria-label="Topics" className="-m-1 flex items-center gap-1 overflow-x-auto p-1">
      {[['all', 'All'], ...topics.map((t) => [t, t])].map(([v, t]) => (
        <button key={v} type="button" role="tab" aria-selected={topic === v} onClick={() => setTopic(v)} className={`ring-focus h-9 shrink-0 rounded-[8px] px-3.5 text-[14px] transition-colors duration-150 ${topic === v ? 'bg-surface text-ink shadow-[0_0_0_1px_var(--line),0_1px_2px_rgb(0_0_0/0.05)]' : 'text-ink-2 hover:text-ink'}`}>
          {t}
        </button>
      ))}
    </div>
  )
}

function Find({ find, q, setQ }: { find: RefObject<HTMLInputElement | null>; q: string; setQ: (v: string) => void }) {
  return (
    <label className={`flex h-9 items-center gap-2 rounded-[8px] bg-surface pl-3.5 pr-1.5 shadow-[0_0_0_1px_var(--line),0_1px_2px_rgb(0_0_0/0.04)] transition-shadow duration-150 focus-within:shadow-[0_0_0_1px_var(--line-strong),0_0_0_4px_color-mix(in_oklab,var(--accent)_12%,transparent)] min-w-0 flex-1 sm:w-[230px] sm:flex-none`}>
      <Search size={14} className="shrink-0 text-ink-3" />
      <input ref={find} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search guides" aria-label="Search guides" className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-ink-3" />
      <kbd className="hidden h-6 min-w-6 place-items-center rounded-[4px] bg-surface-2 px-1.5 font-sans text-[11.5px] text-ink-3 sm:grid">/</kbd>
    </label>
  )
}

function Order({ order, setOrder }: { order: 'new' | 'old'; setOrder: (o: 'new' | 'old') => void }) {
  return (
    <button type="button" onClick={() => setOrder(order === 'new' ? 'old' : 'new')} className="ring-focus flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] px-3 text-[14px] text-ink-2 transition-colors duration-150 hover:text-ink">
      {order === 'new' ? 'Newest' : 'Oldest'}
      <ChevronDown size={13} className={`transition-transform duration-200 ${order === 'old' ? 'rotate-180' : ''}`} />
    </button>
  )
}

/* One bento card: the drawn moment top right, title and line bottom left, the date and read time under them. */
function Card({ g, tall = false }: { g: Guide; tall?: boolean }) {
  const Art = ART[g.art]
  return (
    <Link href={g.path} className={`ring-focus group/c relative flex flex-col justify-end overflow-hidden rounded-[6px] bg-surface p-6 shadow-[0_0_0_1px_var(--line)] transition-shadow duration-200 hover:shadow-[0_0_0_1px_var(--line-strong),0_8px_24px_-12px_rgb(0_0_0/0.12)] sm:p-7 ${tall ? 'min-h-[560px] lg:row-span-2 lg:min-h-0' : 'min-h-[400px]'}`}>
      <Art tall={tall} />
      <div className="relative sm:max-w-[38%]">
        <p className="text-[clamp(24px,2.1vw,30px)] leading-[1.15] tracking-[-0.035em] text-ink">{g.short}</p>
        <p className="mt-2.5 text-[15.5px] leading-[1.55] text-ink-3">{g.line}</p>
        <p className="mt-4 text-[13px] text-ink-3">
          <time dateTime={g.iso}>{day(g.iso)}</time> · {g.topic} · {g.minutes} min read
        </p>
      </div>
    </Link>
  )
}

export function Index({ guides }: { guides: Guide[] }) {
  const topics = useMemo(() => Array.from(new Set(guides.map((g) => g.topic))), [guides])
  const [topic, setTopic] = useState('all')
  const [order, setOrder] = useState<'new' | 'old'>('new')
  const [q, setQ] = useState('')
  const find = useRef<HTMLInputElement>(null)
  // '/' jumps to search, as on most docs sites, unless someone is already typing somewhere
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key !== '/' || e.metaKey || e.ctrlKey || t.closest('input, textarea, select, [contenteditable="true"]')) return
      e.preventDefault()
      find.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const shown = guides
    .filter((g) => (topic === 'all' || g.topic === topic) && (!q.trim() || `${g.title} ${g.line} ${g.topic}`.toLowerCase().includes(q.trim().toLowerCase())))
    .sort((a, b) => (order === 'new' ? b.iso.localeCompare(a.iso) : a.iso.localeCompare(b.iso)))
  // Vercel's bento: with an odd count of three or more, the newest runs the full height on the left and two stack beside it;
  // an even count fills a plain grid, so no card is left alone on the last row
  const bento = shown.length >= 3 && shown.length % 2 === 1

  return (
    <>
      <Hero />

      {/* after Vercel's blog: topic pills left, sort and a small search right */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Pills topics={topics} topic={topic} setTopic={setTopic} />
        <div className="flex items-center gap-1">
          <Order order={order} setOrder={setOrder} />
          <Find find={find} q={q} setQ={setQ} />
        </div>
      </div>

      {shown.length ? (
        <ul className={`mt-6 grid gap-6 lg:grid-cols-2 ${bento ? 'lg:grid-rows-[400px_400px]' : ''}`}>
          {shown.map((g, i) => (
            <li key={g.path} className={bento && i === 0 ? 'flex lg:row-span-2 [&>a]:flex-1' : 'flex [&>a]:flex-1'}>
              <Card g={g} tall={bento && i === 0} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-16 text-[15px] text-ink-3">No guide matches that yet.</p>
      )}
    </>
  )
}
