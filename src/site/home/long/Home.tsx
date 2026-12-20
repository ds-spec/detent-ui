'use client'

import { useEffect, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import { block } from '@/catalog/blocks'
import { DEMOS } from '@/catalog/demos'
import { ENTRIES } from '@/catalog/meta'
import { installCommand, isProBlock, isProComponent, PLANS } from '@/catalog/pro'
import { SIZE, TILE } from '@/catalog/sizes'
import { TEMPLATES } from '@/catalog/templates'

/* The app template home shows: Ivo, live in the hero and in the templates section. */
const HOME_APP = 'ivo'
import { COUNTS, allTemplates, numberWord } from '@/catalog/counts'
import { ArrowRight, ArrowUpRight } from '@/lab/icons'
import { InPlay } from '@/lab/blocks/kit/director'
import { DIRECTORY } from '@/site/Directory'
import { DitherWord } from '@/site/Dither'
import { HomeScreens } from '@/site/home/HomeScreens'
import type { Tone } from '@/site/home/lights'
import { Keys } from '@/site/pro/Keys'
import { Quotes } from '@/site/pro/Quotes'
import { Praise } from '@/site/Praise'
import { wellOf } from '@/site/wells'
import type { Latest } from '@/catalog/latest'
import { BlockPiece, TemplatePiece } from '@/site/library/Library'
import { Mini } from '@/site/Mini'
import { CopyCommand } from '@/site/parts'
import { PriceNow, priceWith, usePromo } from '@/site/Promo'
import { Subscribe } from '@/site/Subscribe'
import { track } from '@/site/track'
import { Compare } from './Compare'
import { PricingCards } from '@/site/pro/Cards'
import { PhoneScene } from '@/site/home/PhoneScene'
import { H2, Leaf, PILL_DARK, PILL_PRO, PILL_SOFT, ProBadge, SECTION, Tabs, WRAP } from './parts'

const PRICE = PLANS[0].price
/** The free piece the hero's copy box installs. */
const HERO_PIECE = 'chart'

type Counts = { total: number; free: number; blocks: number; templates: number; pro: number; fresh: Latest }

export function Home(n: Counts) {
  return (
    <div className="pb-3" style={{ background: 'var(--ground)' }}>
      <style>{`@keyframes tile-wait { 0%,100% { opacity: .45 } 50% { opacity: .9 } } .tile-wait { animation: tile-wait 1.6s ease-in-out infinite } @media (prefers-reduced-motion: reduce) { .tile-wait { animation: none } }`}</style>
      <Leaf>
        <Hero {...n} />
      </Leaf>
      {/* The case for Pro, straight after the hero: most visitors never scroll past a quarter of this page. */}
      <div className="mt-3">
        <Leaf>
          <section className={SECTION}>
            <h2 className={H2}>
              Your AI can copy the look.
              <span className="block text-quiet">Not the states.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[560px] px-5 text-center text-[16px] leading-[1.6] text-ink-3">
              A screenshot shows one moment. A real AI product has dozens: streaming, tool calls, failures, retries, approvals, empty data. Same prompt, two builds: your agent alone, and your agent with Detent.
            </p>
            <div className="mt-10">
              <Compare />
            </div>
          </section>
        </Leaf>
      </div>
      <div className="mt-3">
        <Leaf>
          <Library {...n} />
        </Leaf>
      </div>
      <div className="mt-3">
        <Leaf>
          <Charts />
        </Leaf>
      </div>
      <div className="mt-3">
        <HomeScreens />
        <div className="flex justify-center pb-4 pt-8">
          <Link href="/pro" data-cta="home-screens" className={PILL_PRO}>
            Get every screen with Pro, <PriceNow value={PRICE} /> once
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
      <div className="mt-3">
        <Leaf>
          <Templates />
        </Leaf>
      </div>
      <div className="mt-3">
        <Leaf>
          <Voices />
        </Leaf>
      </div>
      <div className="mt-3">
        <Leaf>
          <Close />
        </Leaf>
      </div>
      <div className="mt-3">
        <Leaf>
          <Questions free={n.total - n.pro} total={n.total} />
        </Leaf>
      </div>
    </div>
  )
}

/* Home, top to bottom: try the free pieces first, then sell Pro. Three Get Pro buttons only: the hero, after the
   screens, and the pricing cards. Hero, copy the look, library, charts, screens, the template, voices, pricing, questions. */

/* Hero: the line Detent owns, a free install to copy (a laptop email on phones), and the proof. */
function Hero({ total, pro, templates }: Counts) {
  return (
    <section className="flex flex-col items-center px-5 pb-16 pt-14 text-center sm:pb-20 sm:pt-20">
      <Link
        href="/components"
        className="rise group hidden h-8 items-center gap-2 rounded-full sm:inline-flex border border-[var(--line)] bg-[var(--surface)] pl-1 pr-3 text-[13px] text-ink-2 transition-colors duration-150 hover:border-[var(--line-strong)] hover:text-ink"
      >
        <span className="whitespace-nowrap rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[12px] text-ink">{total - pro} free</span>
        <span className="whitespace-nowrap">
          {total} components<span className="hidden sm:inline">, {COUNTS.proBlocks} Pro screens, {templates} templates</span>
        </span>
        <ArrowRight size={12} className="text-ink-3 transition-transform duration-150 group-hover:translate-x-0.5" />
      </Link>
      <h1 className="focus-in mt-7 text-[clamp(36px,5vw,74px)] font-normal leading-[1.01] tracking-[-0.055em] text-ink">
        Make your AI product
        <br />
        <span className="text-quiet">
          feel <DitherWord color="var(--accent)">expensive</DitherWord>.
        </span>
      </h1>
      <p className="rise mt-6 hidden max-w-[540px] text-[16px] leading-[1.6] text-ink-3 sm:block" style={{ animationDelay: '120ms' }}>
        Whole screens for AI agents: chat, approvals, evals, voice and onboarding, with loading, streaming, error and empty states already built. Installs with shadcn as source you{'\u00a0'}own.
      </p>
      {/* Phones: one line, then the product itself at its real size, so the first screen moves and can be pressed. */}
      <p className="rise mt-5 max-w-[340px] text-[16px] leading-[1.55] text-ink-3 sm:hidden" style={{ animationDelay: '120ms' }}>
        Whole screens for AI agents, with every state already built.
      </p>
      <PhoneScene className="rise mt-8 max-w-[400px] sm:hidden" />
      {/* Laptop: try a free piece right now, Pro beside it. Phone: nobody installs from a phone, so send it to the laptop. */}
      <div className="rise mt-8 hidden w-full max-w-[540px] items-center gap-2 sm:flex" style={{ animationDelay: '180ms' }}>
        <div className="min-w-0 flex-1">
          <CopyCommand fill command={installCommand(HERO_PIECE, true)} />
        </div>
        <a href="#pricing" data-cta="home-hero" className={`${PILL_DARK} !h-10 !text-[13px]`}>
          Get Pro · <PriceNow value={PRICE} /> once
        </a>
      </div>
      <p className="rise mt-3 hidden text-[13px] text-ink-3 sm:block" style={{ animationDelay: '220ms' }}>
        The chart is free and MIT. Pro is one payment, every update for life.
      </p>
      <div className="rise mt-12 w-full max-w-[400px] sm:hidden" style={{ animationDelay: '180ms' }}>
        <p className="mb-3 text-[15px] font-medium tracking-[-0.012em] text-ink">On your phone? Send it to your laptop.</p>
        <Subscribe
          to="laptop"
          source="home"
          size="xl"
          label={
            <>
              Send it
              <ArrowRight size={14} />
            </>
          }
          placeholder="Your email"
          done={
            <>
              Sent. <span className="text-ink-3">Open it on your laptop.</span>
            </>
          }
          note="One email with the link, a free chart to install and what’s in Pro."
          center
          onDone={() => track('send_to_desktop_submitted', { page: '/', opt_in: false, cta: 'home-hero' })}
        />
      </div>
      <p className="rise mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] text-ink-3" style={{ animationDelay: '280ms' }}>
        <a href={DIRECTORY} target="_blank" rel="noopener noreferrer" className="ring-focus rounded-[4px] transition-colors hover:text-ink">
          Listed in the shadcn directory
        </a>
        <span aria-hidden>·</span>
        <a href="https://www.shadcnweekly.com/issues/8" target="_blank" rel="noopener noreferrer" className="ring-focus rounded-[4px] transition-colors hover:text-ink">
          Featured in Shadcn Weekly
        </a>
        <span aria-hidden>·</span>
        <span>700+ installs</span>
        <span aria-hidden>·</span>
        <a href="https://x.com/next_gendev/status/2119335361554030899" target="_blank" rel="noopener noreferrer" className="ring-focus rounded-[4px] transition-colors hover:text-ink">
          1,000+ bookmarks on X
        </a>
      </p>
      <div className="hidden w-full sm:contents">
        <HeroPreview />
      </div>
      <Praise />
    </section>
  )
}

/* 2b. The Ivo template, live, in the first screen on desktop: the stickiest thing on the site is the app itself.
   The server renders a quiet frame (same markup on the client, so nothing mismatches); the live app mounts after
   first paint, only at 1024px and up. Phones get the template's tile, which plays but can't be pressed. */
function HeroPreview() {
  const app = TEMPLATES.find((t) => t.id === HOME_APP)
  const [live, setLive] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!matchMedia('(min-width: 1024px)').matches) return
    const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setLive(true), { timeout: 1500 })
      return () => w.cancelIdleCallback?.(id)
    }
    const t = setTimeout(() => setLive(true), 600)
    return () => clearTimeout(t)
  }, [])
  if (!app) return null
  return (
    <div className="rise mt-12 w-full max-w-[1120px]" style={{ animationDelay: '260ms' }}>
      <div className="hidden rounded-[12px] bg-[var(--mount)] p-1 text-left shadow-[0_0_0_1px_var(--line)] lg:block">
        <div className="relative isolate aspect-[1280/910] overflow-clip rounded-[8px] shadow-[0_0_0_1px_var(--line)]" style={{ background: wellOf('violet') }}>
          {live && (
            <div className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <TemplatePiece id={app.id} onReady={() => setReady(true)} />
            </div>
          )}
          <div aria-hidden className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 motion-reduce:transition-none ${ready ? 'opacity-0' : 'opacity-100'}`}>
            <span className="tile-wait text-[13px] text-ink-3">{app.name} · AI workspace template</span>
          </div>
        </div>
        <div className="flex items-center gap-3 px-2.5 pb-1.5 pt-2.5">
          <span className="min-w-0 flex-1 truncate text-[13px] text-ink-3">
            <span className="text-ink">{app.name}</span> · the whole app, running. Press anything.
          </span>
          <Link href={`/templates/${app.id}`} className="ring-focus flex shrink-0 items-center gap-1 rounded-[4px] text-[13px] text-ink-3 transition-colors hover:text-ink">
            Open it full size
            <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
      <div className="text-left lg:hidden">
        <Tile wide it={{ id: app.id, name: `${app.name} · AI workspace template`, line: app.line, pro: true, href: `/templates/${app.id}`, tone: 'violet', piece: (r) => <TemplatePiece id={app.id} onReady={r} /> }} />
      </div>
    </div>
  )
}

/* 3. The library, in tabs: six big live cards each. */
export type Item = { id: string; name: string; line: string; pro: boolean; href: string; tone: Tone; piece: (ready: () => void) => ReactNode }
const FAMILY_TONE: Record<string, Tone> = { agents: 'blue', data: 'amber', inputs: 'rose', feedback: 'violet', essentials: 'violet', overlays: 'rose', marketing: 'amber' }
const KIND_TONE: Record<string, Tone> = { app: 'blue', flow: 'violet', section: 'amber' }

export function Piece({ id, onReady, max = 0.75 }: { id: string; onReady?: () => void; max?: number }) {
  const Demo = DEMOS[id]
  const e = ENTRIES.find((x) => x.id === id)
  if (!Demo || !e) return null
  const size = TILE[id] ?? SIZE[id]
  return (
    <Mini pad={22} max={max} onReady={onReady}>
      {e.bleed && size ? (
        <div className="relative" style={{ width: size[0], height: size[1] }}>
          <Demo />
        </div>
      ) : (
        <Demo />
      )}
    </Mini>
  )
}

const comp = (id: string): Item => {
  const e = ENTRIES.find((x) => x.id === id)!
  return { id, name: e.name, line: e.short ?? e.line, pro: isProComponent(id), href: `/components/${id}`, tone: FAMILY_TONE[e.category] ?? 'blue', piece: (r) => <Piece id={id} onReady={r} /> }
}
const blk = (id: string): Item => {
  const b = block(id)!
  return { id, name: b.name, line: b.line, pro: isProBlock(id), href: `/blocks/${id}`, tone: KIND_TONE[b.kind] ?? 'blue', piece: (r) => <BlockPiece id={id} onReady={r} /> }
}
const SHELVES = {
  components: { label: 'Components', all: '/components', items: () => ['tool-call', 'trace', 'agent-wallet', 'extract', 'citation', 'livelist'].map(comp) },
  blocks: { label: 'Blocks', all: '/blocks', items: () => ['agent-chat', 'support-inbox', 'evals', 'task-to-merge', 'onboarding', 'pricing'].map(blk) },
  templates: {
    label: 'Templates',
    all: '/templates',
    items: () => [...TEMPLATES].filter((t) => t.id !== 'detent').sort((a, b) => Number(b.id === HOME_APP) - Number(a.id === HOME_APP)).map((t) => ({ id: t.id, name: t.name, line: `${t.kind}. ${t.line}`, pro: true, href: `/templates/${t.id}`, tone: 'violet' as Tone, piece: (r: () => void) => <TemplatePiece id={t.id} onReady={r} /> })),
  },
} as const
type Shelf = keyof typeof SHELVES

/* A library card: a soft placeholder with the piece's name holds the space until the live piece is in. */
export function Tile({ it, wide = false }: { it: Item; wide?: boolean }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 4000)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="group relative block rounded-[12px] bg-[var(--mount)] p-1 shadow-[0_0_0_1px_var(--line)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_var(--line-strong),0_12px_30px_-16px_rgb(0_0_0/0.18)]">
      <div className={`relative isolate ${wide ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[4/3]'} overflow-clip rounded-[8px] shadow-[0_0_0_1px_var(--line)]`} style={{ background: wellOf(it.tone) }}>
        <div aria-hidden inert className={`pointer-events-none absolute inset-0 transition-[opacity,transform] duration-500 [transition-timing-function:cubic-bezier(0.2,0.9,0.25,1)] group-hover:scale-[1.02] ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <InPlay.Provider value>{it.piece(() => setReady(true))}</InPlay.Provider>
        </div>
        <div aria-hidden className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 motion-reduce:transition-none ${ready ? 'opacity-0' : 'opacity-100'}`}>
          <span className="tile-wait text-[13px] text-ink-3">{it.name}</span>
        </div>
        {it.pro && (
          <span className="absolute right-2.5 top-2.5">
            <ProBadge />
          </span>
        )}
      </div>
      <div className="flex items-center gap-3 px-2.5 pb-1.5 pt-2.5">
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] text-ink">{it.name}</span>
          <span className="block truncate text-[13px] text-ink-3">{it.line}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 text-[13px] text-ink-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {it.pro ? 'In Pro' : 'Free'}
          <ArrowUpRight size={12} />
        </span>
      </div>
      <Link href={it.href} aria-label={`${it.name}, ${it.pro ? 'in Pro' : 'free'}`} className="ring-focus absolute inset-0 z-10 rounded-[12px]" />
    </div>
  )
}

function Library({ total, blocks, templates }: Counts) {
  const [tab, setTab] = useState<Shelf>('components')
  const shelf = SHELVES[tab]
  const count = { components: total, blocks, templates }
  return (
    <section id="library" className={`${SECTION} scroll-mt-16`}>
      <h2 className={H2}>
        These aren’t screenshots.
        <span className="block text-quiet">Go on, use one.</span>
      </h2>
      <div className="mt-10">
        <Tabs label="Library" value={tab} onChange={(v) => setTab(v as Shelf)} items={(Object.keys(SHELVES) as Shelf[]).map((k) => ({ id: k, label: SHELVES[k].label }))} />
      </div>
      <ul key={tab} className={`${WRAP} mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3`}>
        {shelf.items().map((it) => (
          <li key={it.id} className="min-w-0">
            <Tile it={it} />
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <Link href={shelf.all} className={PILL_SOFT}>
          All {count[tab]} {shelf.label.toLowerCase()}
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </section>
  )
}

/* 4. Proof, the Detent way: the keyboard of faces. */
function Voices() {
  return (
    <section className={`${SECTION} ${WRAP} !max-w-[1240px]`}>
      <h2 className={H2}>
        From people shipping with Pro.
        <span className="block text-quiet">What they told us after building with it.</span>
      </h2>
      <div className="mt-10 md:hidden">
        <Quotes />
      </div>
      <div className="mt-14 hidden md:block">
        <Keys />
      </div>
    </section>
  )
}

/* 6. Charts: the part of Detent others don't have. Two free, two Pro, all live. */
const CHARTS = ['chart', 'trend', 'askchart', 'bridge']
export function Charts() {
  return (
    <section className={SECTION}>
      <h2 className={H2}>
        Charts that say what changed.
        <span className="block text-quiet">Not just bars and lines.</span>
      </h2>
      <p className="mx-auto mt-5 max-w-[520px] px-5 text-center text-[16px] leading-[1.6] text-ink-3">Each of these says what changed in words, right next to the picture. Press, drag and hover, they’re the real components.</p>
      <ul className={`${WRAP} !max-w-[1120px] mt-10 grid gap-3.5 sm:grid-cols-2`}>
        {CHARTS.map((id) => (
          <li key={id} className="min-w-0">
            <Tile it={comp(id)} />
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <Link href="/components" className={PILL_SOFT}>
          See every chart
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </section>
  )
}

/* 7. Takes your theme: one stage you can restyle, instead of a row of feature cards. */
const THEMES = [
  { name: 'Blue', accent: '#3d6dff' },
  { name: 'Violet', accent: '#7c3aed' },
  { name: 'Rose', accent: '#e11d74' },
  { name: 'Green', accent: '#0f9f6e' },
]
/* The AI calendar reads --accent all through, so the swatches change it for real. */
const THEMED = 'week'
export function Own() {
  const [theme, setTheme] = useState(THEMES[0])
  const [dark, setDark] = useState(false)
  const Piece = DEMOS[THEMED]
  return (
    <section className={`${SECTION} mx-auto grid max-w-[1240px] items-center gap-x-14 gap-y-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]`}>
      <div>
        <h2 className={`${H2} lg:!text-left`}>
          Drop it in.
          <span className="block text-quiet">It looks like yours.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[440px] text-center text-[16px] leading-[1.6] text-ink-3 lg:mx-0 lg:text-left">
          Detent reads your shadcn theme. Your primary becomes its accent, it uses your background, borders and muted text, and .dark turns it dark. The source lands in your project, yours to change.
        </p>
        <div className="mx-auto mt-7 max-w-[400px] lg:mx-0">
          <CopyCommand fill command={installCommand(THEMED, !isProComponent(THEMED))} />
          <p className="mt-2 text-center text-[13px] text-ink-3 lg:text-left">The AI calendar is free, MIT. Try it in your app now.</p>
        </div>
        <div className="mt-5 flex justify-center lg:justify-start">
          <Link href="/system" className="ring-focus group flex items-center gap-1 rounded-[6px] text-[14px] text-ink-2 transition-colors hover:text-ink">
            See the tokens it reads
            <ArrowUpRight size={13} className="transition-transform duration-150 group-hover:-translate-y-px group-hover:translate-x-px" />
          </Link>
        </div>
      </div>

      <div className="rounded-[12px] bg-[var(--mount)] p-1 shadow-[0_0_0_1px_var(--line)]">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-2.5 pt-2">
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Primary colour">
            {THEMES.map((t) => (
              <button
                key={t.name}
                type="button"
                role="radio"
                aria-checked={t.name === theme.name}
                aria-label={t.name}
                onClick={() => setTheme(t)}
                className="ring-focus size-[22px] rounded-full transition-transform duration-150 active:scale-90"
                style={{ background: t.accent, boxShadow: t.name === theme.name ? `0 0 0 2px var(--mount), 0 0 0 3.5px ${t.accent}` : 'inset 0 0 0 1px rgb(0 0 0 / 0.08)' }}
              />
            ))}
            <span className="ml-1.5 text-[13px] text-ink-3">--primary</span>
          </div>
          <div className="flex gap-1 rounded-full bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] p-1" role="radiogroup" aria-label="Mode">
            {(['Light', 'Dark'] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={(m === 'Dark') === dark}
                onClick={() => setDark(m === 'Dark')}
                className={`ring-focus h-7 rounded-full px-3 text-[13px] transition-[background-color,color] duration-150 ${(m === 'Dark') === dark ? 'bg-surface text-ink shadow-[0_0_0_1px_var(--line)]' : 'text-ink-3 hover:text-ink'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div
          data-theme={dark ? 'dark' : 'light'}
          className="relative isolate aspect-[16/10] overflow-clip rounded-[8px] shadow-[0_0_0_1px_var(--line)] transition-[background-color] duration-300"
          style={{ background: 'var(--surface)', colorScheme: dark ? 'dark' : 'light', '--accent': theme.accent, '--color-accent': theme.accent } as CSSProperties}
        >
          {Piece ? (
            <Mini pad={24} max={0.95}>
              <Piece />
            </Mini>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/* 9. Questions. */
function Questions({ free, total }: { free: number; total: number }) {
  const promo = usePromo()
  const qa: [string, string][] = [
    ['Isn’t this free in shadcn or AI Elements?', 'Those give you the parts: a message, a tool call, a confirmation. Detent gives you the finished screen, like an inbox, evals, a run trace or approvals, with loading, streaming, error and empty states already worked out.'],
    ['Is it a subscription?', 'No. Pay once and keep every update and every new piece, for life.'],
    ['I’m not a designer. Will it look good?', 'Yes. Every piece is already designed, and it takes your shadcn theme and dark mode, so it matches your app out of the box.'],
    ['What is Detent?', 'React components, whole screens and templates for AI products and the app around them. They install with the shadcn CLI, land in your project as source, and take on your theme.'],
    ['Do I need shadcn or Tailwind?', 'Detent installs with the shadcn CLI into a React project with Tailwind CSS v4. Next.js is what we test on.'],
    ['How do I install a piece?', `Run the command on its page, like ${installCommand('chart', true)}, or ask your coding agent and it does it for you.`],
    ['Does it work with Claude Code, Cursor or Codex?', 'Yes. Give your agent the setup prompt once. Every piece has a page written for agents, so it places it well instead of guessing.'],
    ['Does it work in light and dark mode?', 'Yes. Every piece reads your theme tokens, and .dark turns it dark.'],
    ['What is free and what is Pro?', `${free} of the ${total} components and ${numberWord(COUNTS.freeBlocks)} website blocks are free under MIT, for anyone. Pro adds the rest, every whole screen and ${allTemplates()}, for $${priceWith(promo, PRICE)} once.`],
    ['What do I get with Pro?', `Every Pro component, every whole screen (agent chat, support inbox, evals and more), ${allTemplates()}, and the plans your agent builds whole pages from. One payment, every update for life.`],
    ['Can I use it in client projects?', 'Yes, in as many projects as you like, commercial ones included. You can’t resell the components themselves.'],
  ]
  return (
    <section className={`${SECTION} mx-auto grid max-w-[1240px] gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]`}>
      <h2 className={`${H2} lg:!text-left`}>
        Questions.
        <span className="block text-quiet">Before you start.</span>
      </h2>
      <div>
        {qa.map(([q, a]) => (
          <details key={q} className="group/q shadow-[inset_0_1px_0_var(--line)] last:shadow-[inset_0_1px_0_var(--line),inset_0_-1px_0_var(--line)]">
            <summary className="ring-focus flex cursor-pointer list-none items-center justify-between gap-6 rounded-[6px] py-5 text-[17px] tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-ink-2 [&::-webkit-details-marker]:hidden">
              {q}
              <span aria-hidden className="relative size-3.5 shrink-0 text-ink-3">
                <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
                <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-200 group-open/q:scale-y-0" />
              </span>
            </summary>
            <p className="max-w-[620px] pb-6 text-[15px] leading-[1.6] text-ink-3">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* 3. The Ivo workspace template, running live: what most buyers install first. */
function Templates() {
  const app = TEMPLATES.find((t) => t.id === HOME_APP)
  const site = TEMPLATES.find((t) => t.form !== 'app')
  if (!app) return null
  return (
    <section id="templates" className={`${SECTION} scroll-mt-16`}>
      <h2 className={H2}>
        Start from a finished AI app.
        <span className="block text-quiet">Not a blank page.</span>
      </h2>
      <p className="mx-auto mt-5 max-w-[540px] px-5 text-center text-[16px] leading-[1.6] text-ink-3">{app.pitch} Clone it, rename it, ship it.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <Link href={`/templates/${app.id}`} data-cta="home-templates-demo" className={PILL_SOFT}>
          Try the whole app
          <ArrowUpRight size={13} />
        </Link>
      </div>
      {site && (
        <p className="mt-5 px-5 text-center text-[14px] text-ink-3">
          Also in Pro:{' '}
          <Link href={`/templates/${site.id}`} className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors hover:text-ink">
            {site.name}, the landing page for an AI agent
          </Link>
        </p>
      )}
    </section>
  )
}

/* Two doors: the two kinds of people who buy Detent. Lives on /agencies, where the agency door goes to the price. */
const DOORS = [
  {
    who: 'For founders',
    title: 'Your AI product isn’t live yet. It should still look funded.',
    line: 'Agent chat, voice, evals, onboarding and settings, every state worked out, so the first people who see it trust it.',
    href: '/pro',
    cta: 'Get Pro',
  },
  {
    who: 'For agencies',
    title: 'Deliver AI products your clients think cost $20k.',
    line: 'The template, every screen and every component, restyled to each client’s brand. Use them in unlimited projects.',
    href: '/agencies',
    cta: 'Detent for agencies',
  },
]
export function Doors({ buy = '/pro', agency = '/agencies' }: { buy?: string; agency?: string } = {}) {
  return (
    <section className={SECTION}>
      <h2 className={H2}>
        Built for two kinds of team.
        <span className="block text-quiet">Pick your door.</span>
      </h2>
      <ul className={`${WRAP} !max-w-[1120px] mt-10 grid gap-3.5 md:grid-cols-2`}>
        {DOORS.map((d) => (
          <li key={d.who} className="flex flex-col rounded-[12px] bg-[var(--mount)] p-7 shadow-[0_0_0_1px_var(--line)] sm:p-9">
            <span className="text-[13px] text-ink-3">{d.who}</span>
            <h3 className="mt-3 text-balance text-[24px] font-normal leading-[1.15] tracking-[-0.03em] text-ink sm:text-[28px]">{d.title}</h3>
            <p className="mt-4 max-w-[440px] text-[15px] leading-[1.6] text-ink-3">{d.line}</p>
            <div className="mt-8">
              <Link href={d.href === '/pro' ? buy : agency} data-cta={`door-${d.href.slice(1)}`} className={PILL_DARK}>
                {d.href === '/agencies' && agency !== '/agencies' ? 'See the licence' : d.cta}
                <ArrowRight size={13} />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* 10. The close: what one payment buys, and the button. */
function Close() {
  return (
    <section id="pricing" className={`${SECTION} flex scroll-mt-16 flex-col items-center px-5 text-center`}>
      <h2 className={H2}>
        Ship the AI app this week.
        <span className="block text-quiet">Skip the weeks of UI.</span>
      </h2>
      {/* The page's best argument, said again where the price is: the states are what Pro saves you. */}
      <p className="mt-5 max-w-[560px] text-[16px] leading-[1.6] text-ink-3">
        Your AI can copy the look. Detent ships the states: streaming, tool calls, failures, approvals and empty data, already worked out.
      </p>
      <div className="mt-10 w-full">
        <PricingCards cta="home-cards" />
      </div>
    </section>
  )
}
