'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ComponentType, CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BLOCK_VIEWS } from '@pro'
import { DEMOS } from '@/catalog/demos'
import { capitalise, numberWord } from '@/catalog/counts'
import { priceWith, usePromo } from '@/site/Promo'
import { useChoice } from '@/site/pro/Buy'
import { buttonLook } from '@/ui/look'

/* The /pro page's proof: the product a founder ends up with. One AI support app, Harbor (the workspace the Settings screen already names), whose sidebar is the
   table of contents and whose every screen is a live Pro piece. Desktop gets the app; below lg, the same
   screens stack as chapters. */

type Chapter = {
  id: string
  nav: string
  group: 'Support' | 'Build' | 'Workspace'
  count?: string
  needs?: string
  /** The outcome for the founder, short enough for two lines in a sixth of the page. */
  title: string
  line: string
  /** Where the screen lives in Harbor, shown in the window's address bar. */
  path: string
  name: string
  kind: 'Pro screen' | 'Pro component'
  href: string
  /** The size the piece was drawn for: smaller panes scale it down rather than squeeze it. */
  fit: [number, number]
  /** Takes the wheel or touch for itself (a pannable canvas), so the page asks before handing it over. */
  grabs?: boolean
  view: (wide: boolean) => ReactNode
}

const block = (id: string) => {
  const View = BLOCK_VIEWS[id as keyof typeof BLOCK_VIEWS] as ComponentType | undefined
  return View ? <View /> : null
}

const CHAPTERS: Chapter[] = [
  {
    id: 'inbox',
    path: 'inbox',
    nav: 'Inbox',
    group: 'Support',
    title: 'Tickets sorted before you open them',
    line: 'Every reply drafted, with its sources.',
    name: 'Support inbox',
    kind: 'Pro screen',
    href: '/blocks/support-inbox',
    fit: [940, 600],
    view: () => block('support-inbox'),
  },
  {
    id: 'agents',
    path: 'agents',
    nav: 'Agents',
    group: 'Support',
    title: 'Today’s agents, in one sentence',
    line: 'Runs, failures and spend, and what to fix.',
    name: 'Agent dashboard',
    kind: 'Pro screen',
    href: '/blocks/agent-dashboard',
    fit: [980, 640],
    view: () => block('agent-dashboard'),
  },
  {
    id: 'runs',
    path: 'runs/4821',
    nav: 'Runs',
    group: 'Support',
    count: '302',
    title: 'Every run, readable by anyone',
    line: 'Each tool it called, how long, where it failed.',
    name: 'Agent circuit',
    kind: 'Pro component',
    href: '/components/agent-circuit',
    fit: [900, 560],
    view: (wide) => <Runs wide={wide} />,
  },
  {
    id: 'workflows',
    path: 'workflows/support-replies',
    nav: 'Workflows',
    group: 'Build',
    title: 'Rules your agent works by',
    line: 'A refund over $25 waits for a person.',
    name: 'Workflow canvas',
    kind: 'Pro screen',
    href: '/blocks/workflow',
    /* Never scaled: the canvas draws its wires from where its ports are on screen, so a CSS scale breaks them. It zooms itself to fit. */
    fit: [1, 1],
    grabs: true,
    view: () => block('workflow'),
  },
  {
    id: 'evals',
    path: 'evals/refund-agent',
    nav: 'Evals',
    group: 'Build',
    needs: 'v13 waits for you',
    title: 'No prompt ships worse than the last',
    line: 'Tested case by case before anyone sees it.',
    name: 'Evals',
    kind: 'Pro screen',
    href: '/blocks/evals',
    fit: [980, 640],
    view: () => block('evals'),
  },
  {
    id: 'onboarding',
    path: 'welcome',
    nav: 'Setup',
    group: 'Workspace',
    title: 'Onboarding that leaves something real',
    line: 'Tools connected, the team invited, a first agent running.',
    name: 'Onboarding',
    kind: 'Pro screen',
    href: '/blocks/onboarding',
    fit: [1100, 680],
    view: () => block('onboarding'),
  },
]

/* ───────────────────────── the wash, the window ───────────────────────── */

/* The Onboarding block's ground: soft light from four corners, under a film grain. Dark drops the warm corner, which turns
   muddy brown on a near-black ground, and keeps to blue, violet and cyan. */
const WASH_DARK =
  'radial-gradient(55% 50% at 85% 8%, color-mix(in oklch, var(--accent) 34%, transparent), transparent 72%), radial-gradient(60% 55% at 4% 100%, oklch(0.55 0.13 285 / 0.32), transparent 72%), radial-gradient(45% 45% at 18% 12%, oklch(0.6 0.1 300 / 0.22), transparent 70%), radial-gradient(50% 50% at 100% 85%, oklch(0.62 0.09 210 / 0.2), transparent 70%)'
const WASH =
  'radial-gradient(55% 50% at 85% 8%, color-mix(in oklch, var(--accent) 40%, transparent), transparent 72%), radial-gradient(60% 55% at 4% 100%, oklch(0.78 0.14 55 / 0.45), transparent 72%), radial-gradient(45% 45% at 18% 12%, oklch(0.8 0.11 300 / 0.36), transparent 70%), radial-gradient(50% 50% at 100% 85%, oklch(0.82 0.1 200 / 0.32), transparent 70%)'

export function Wash({ label, className = '', children }: { label?: ReactNode; className?: string; children: ReactNode }) {
  const grain = `grain-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <div className={`relative overflow-hidden rounded-[12px] bg-surface-2 ${className}`}>
      <span aria-hidden className="absolute inset-0 dark:hidden" style={{ background: WASH }} />
      <span aria-hidden className="absolute inset-0 hidden dark:block" style={{ background: WASH_DARK }} />
      <svg aria-hidden className="absolute inset-0 size-full opacity-[0.22] mix-blend-soft-light">
        <filter id={grain}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grain})`} />
      </svg>
      {label && <div className="absolute left-5 top-4 text-[12px] text-ink-2 sm:left-10 sm:top-6 sm:text-[13px]">{label}</div>}
      {children}
    </div>
  )
}

/** A browser window that runs off the bottom of its wash, the way the Onboarding block shows its workspace. */
export function Window({ url, className = '', style, children }: { url: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div style={style} className={`absolute flex flex-col overflow-hidden rounded-[12px] bg-bg shadow-[0_0_0_1px_var(--line),0_30px_70px_-30px_rgb(0_0_0/0.35),0_10px_24px_-12px_rgb(0_0_0/0.12)] ${className}`}>
      <div className="flex h-10 shrink-0 items-center gap-3 px-3.5 shadow-[inset_0_-1px_0_var(--line)]">
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-surface-3" />
          ))}
        </span>
        <span className="mx-auto flex h-6 min-w-0 items-center truncate rounded-[6px] bg-surface-2 px-3 font-mono text-[11px] text-ink-3" translate="no">
          {url}
        </span>
        <span className="w-[42px] shrink-0" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  )
}

/* ───────────────────────── the app being built (lg and up) ───────────────────────── */

export const BLEED = 28
const DWELL = 9000
const EASE = [0.2, 0, 0, 1] as const
const SPRING = { type: 'spring', stiffness: 420, damping: 34 } as const

/**
 * Harbor gets built one screen at a time, like the Onboarding block's workspace: each step says what the screen does for
 * the founder, and adds it to the app's sidebar. Placeholders stand for the screens still to come.
 */
export function Product() {
  const reduce = useReducedMotion()
  const { plan, buyable } = useChoice()
  const promo = usePromo()
  const [at, setAt] = useState(0)
  const [reached, setReached] = useState(0)
  const [done, setDone] = useState(false)
  const [seen, setSeen] = useState(false)
  const [held, setHeld] = useState(false)
  const [took, setTook] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const ch = CHAPTERS[at]
  const last = CHAPTERS.length - 1
  const playing = !reduce && seen && !held && !took && !done

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(!!e?.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const show = (i: number) => {
    setAt(i)
    setReached((r) => Math.max(r, i))
  }
  const next = () => (at === last ? setDone(true) : show(at + 1))

  /* While nobody has touched it, the current step's bar fills over the dwell, then the next screen is added. */
  useEffect(() => {
    if (!playing) {
      if (bar.current) bar.current.style.transform = 'scaleX(1)'
      return
    }
    let start = performance.now()
    let raf = 0
    const go = (now: number) => {
      if (document.hidden) start += 16
      const t = Math.min(1, (now - start) / DWELL)
      if (bar.current) bar.current.style.transform = `scaleX(${t})`
      if (t >= 1) {
        if (at === last) setDone(true)
        else show(at + 1)
      } else raf = requestAnimationFrame(go)
    }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [playing, at, last])

  const drive = (fn: () => void) => () => {
    setTook(true)
    fn()
  }
  const restart = drive(() => {
    setDone(false)
    setAt(0)
    setReached(0)
  })

  return (
    <div ref={root} onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocusCapture={() => setHeld(true)} onBlurCapture={() => setHeld(false)}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-10">
        <div>
          <div className="flex items-center gap-3">
            <ol className="flex items-center gap-1" aria-label={done ? `All ${numberWord(CHAPTERS.length)} screens added` : `Screen ${at + 1} of ${CHAPTERS.length}`}>
              {CHAPTERS.map((c, i) => {
                const finished = done || i < at || (i <= reached && i !== at)
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-label={c.nav}
                      aria-current={!done && i === at ? 'step' : undefined}
                      disabled={i > reached}
                      onClick={drive(() => (setDone(false), show(i)))}
                      className="ring-focus flex h-6 items-center rounded-full px-0.5 disabled:cursor-default"
                    >
                      <span className="relative block h-1 w-7 overflow-hidden rounded-full bg-surface-3">
                        {!done && i === at ? (
                          <span ref={bar} className="absolute inset-0 origin-left rounded-full bg-ink" style={{ transform: 'scaleX(0)' }} />
                        ) : (
                          <motion.span className="absolute inset-0 origin-left rounded-full bg-[var(--ok)]" initial={false} animate={{ scaleX: finished ? 1 : 0 }} transition={reduce ? { duration: 0 } : SPRING} />
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
          <AnimatePresence initial={false} mode="wait">
            <motion.p
              key={done ? 'done' : ch.id}
              aria-live="polite"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: reduce ? 0 : 0.26, ease: EASE }}
              className="mt-5 min-h-[72px] max-w-[760px] text-balance text-[28px] leading-[1.25] tracking-[-0.022em] text-ink"
            >
              {done ? (
                <>
                  That’s Harbor. <span className="text-quiet">{capitalise(numberWord(CHAPTERS.length))} screens, every state worked out, yours to ship for ${priceWith(promo, plan.price)} once.</span>
                </>
              ) : (
                <>
                  {ch.title}. <span className="text-quiet">{ch.line}</span>
                </>
              )}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-2 pb-2">
          {done ? (
            <>
              <button type="button" onClick={restart} {...buttonLook({ variant: 'ghost', size: 'lg' })}>
                Start over
              </button>
              {buyable && (
                <a href={plan.href} data-cta="pro-harbor" {...buttonLook({ variant: 'primary', size: 'lg' })}>
                  Get Pro
                </a>
              )}
            </>
          ) : (
            <>
              <Link href={ch.href} {...buttonLook({ variant: 'ghost', size: 'lg' })}>
                Open {ch.name}
              </Link>
              <button type="button" onClick={drive(() => show(Math.max(0, at - 1)))} disabled={at === 0} {...buttonLook({ variant: 'secondary', size: 'lg' })}>
                Back
              </button>
              <button type="button" onClick={drive(next)} {...buttonLook({ variant: 'primary', size: 'lg' })}>
                {at === last ? 'Finish' : 'Continue'}
              </button>
            </>
          )}
        </div>
      </div>

      <Wash label={<span>Your product, so far</span>} className="mt-8 h-[clamp(640px,calc(100svh-120px),820px)]">
        <Window url={`harbor.app/${ch.path}`} className="left-10 right-10 top-16" style={{ bottom: -BLEED }}>
          <div id="pro-pane" className="relative h-full min-h-0 min-w-0" onPointerDownCapture={() => setTook(true)}>
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div key={ch.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.28, ease: EASE }} className="absolute inset-0" style={{ bottom: BLEED }}>
                <Stage fit={ch.fit} grabs={ch.grabs}>
                  {ch.view(true)}
                </Stage>
              </motion.div>
            </AnimatePresence>
          </div>
        </Window>
      </Wash>
    </div>
  )
}

/* ───────────────────────── one live screen, fitted ───────────────────────── */

const COARSE = '(pointer: coarse)'
const onPointerKind = (fn: () => void) => {
  const mq = window.matchMedia(COARSE)
  mq.addEventListener('change', fn)
  return () => mq.removeEventListener('change', fn)
}
const isCoarse = () => window.matchMedia(COARSE).matches

/** Lays the piece out at the pane's own size, and only scales it down when the pane is smaller than the size it was drawn for. */
export function Stage({ fit, grabs = false, native = 0, children }: { fit: [number, number]; grabs?: boolean; native?: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number; s: number } | null>(null)
  const [live, setLive] = useState(false)
  const coarse = useSyncExternalStore(onPointerKind, isCoarse, () => false)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const read = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      /* Narrower than `native`, the piece lays out its own phone version instead of shrinking. */
      const s = w < native ? 1 : Math.min(1, w / fit[0], h / fit[1])
      setSize({ w: w / s, h: h / s, s })
    }
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fit, native])

  /* A canvas that pans on the wheel would trap the page's scroll: until someone clicks into it, the wheel scrolls the page. */
  useEffect(() => {
    const el = box.current
    if (!el || !grabs || live) return
    const pass = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) e.stopPropagation()
    }
    el.addEventListener('wheel', pass, { capture: true, passive: true })
    return () => el.removeEventListener('wheel', pass, { capture: true })
  }, [grabs, live])

  return (
    <div ref={box} className="relative size-full overflow-hidden" onPointerDownCapture={() => setLive(true)}>
      {size && (
        <div className="absolute left-0 top-0 origin-top-left text-ink" style={{ width: size.w, height: size.h, transform: size.s < 1 ? `scale(${size.s})` : undefined }}>
          {children}
        </div>
      )}
      {grabs && coarse && !live && (
        <button
          type="button"
          onClick={() => setLive(true)}
          className="absolute inset-0 flex items-end justify-center bg-transparent pb-5 outline-hidden focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <span className="rounded-[6px] bg-ink px-3 py-1.5 text-[13px] text-surface shadow-[var(--elev-float)]">Tap to edit the workflow</span>
        </button>
      )}
    </div>
  )
}

/* ───────────────────────── Runs: the list, and the run drawn ───────────────────────── */

type Run = { id: string; what: string; at: string; tone: 'blue' | 'green' | 'amber' | 'red'; state: string }

const RUNS: Run[] = [
  { id: '4821', what: 'Charged twice', at: '13:56', tone: 'blue', state: 'Running' },
  { id: '4820', what: 'Billing email', at: '13:51', tone: 'green', state: 'Done' },
  { id: '4818', what: 'Refund $64', at: '13:44', tone: 'amber', state: 'Waits for Tom' },
  { id: '4815', what: 'Export invoices', at: '13:32', tone: 'green', state: 'Done' },
  { id: '4811', what: 'Cancel at renewal', at: '13:20', tone: 'green', state: 'Done' },
  { id: '4807', what: 'Update card', at: '13:02', tone: 'red', state: 'Failed' },
  { id: '4804', what: 'Missing receipt', at: '12:47', tone: 'green', state: 'Done' },
  { id: '4801', what: 'Seats 8 to 12', at: '12:31', tone: 'green', state: 'Done' },
]

const DOT: Record<Run['tone'], string> = {
  blue: 'bg-accent',
  green: 'bg-[#1f9d55]',
  amber: 'bg-[#e5a023]',
  red: 'bg-[#e5484d]',
}

function Runs({ wide }: { wide: boolean }) {
  const Circuit = DEMOS['agent-circuit']
  return (
    <div className={`grid size-full ${wide ? 'grid-cols-[272px_minmax(0,1fr)]' : 'grid-cols-1'}`}>
      {wide && (
        <div className="flex min-h-0 flex-col shadow-[inset_-0.5px_0_0_var(--line-strong)]">
          <div className="flex h-11 shrink-0 items-center gap-2 px-4 shadow-[inset_0_-0.5px_0_var(--line-strong)]">
            <span className="text-[13px] font-medium text-ink">Runs</span>
            <span className="text-[12px] text-[var(--quiet)]">Today · Juno</span>
          </div>
          <ul className="min-h-0 flex-1 overflow-hidden py-1">
            {RUNS.map((r, i) => (
              <li key={r.id} className={`mx-1.5 flex h-9 items-center gap-2.5 rounded-[6px] px-2.5 text-[13px] ${i === 0 ? 'bg-[color-mix(in_srgb,var(--ink)_6%,transparent)]' : ''}`}>
                <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${DOT[r.tone]}`} />
                <span className="tnum w-9 shrink-0 text-[12px] text-[var(--quiet)]">{r.id}</span>
                <span className={`min-w-0 flex-1 truncate ${i === 0 ? 'text-ink' : 'text-ink-2'}`}>{r.what}</span>
                <span className="sr-only">{r.state}</span>
                <span className="tnum shrink-0 text-[12px] text-[var(--quiet)]">{r.at}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="relative min-h-0 min-w-0">{Circuit ? <Circuit /> : null}</div>
    </div>
  )
}

/* ───────────────────────── below lg: the same screens, as chapters ───────────────────────── */

export function Chapters() {
  return (
    <ol className="grid gap-16">
      {CHAPTERS.map((c) => (
        <li key={c.id}>
          <p className="text-balance text-[21px] leading-[1.3] tracking-[-0.018em] text-ink">
            {c.title}. <span className="text-quiet">{c.line}</span>
          </p>
          <Wash className="mt-5 h-[640px] sm:h-[680px]">
            <Window url={`harbor.app/${c.path}`} className="left-3 right-3 top-3 sm:left-6 sm:right-6 sm:top-6" style={{ bottom: -BLEED }}>
              <Lazy className="absolute inset-0" style={{ bottom: BLEED }}>
                <Stage fit={c.fit} native={600} grabs={c.grabs}>
                  {c.view(false)}
                </Stage>
              </Lazy>
            </Window>
          </Wash>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[13px] text-ink-3">
              <span className="text-ink-2">{c.name}</span> · {c.kind}
            </span>
            <Link href={c.href} {...buttonLook({ variant: 'secondary', size: 'sm' })}>
              Open
            </Link>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Mounts a screen when it comes near the viewport, so six live screens never start at once. */
function Lazy({ className, style, children }: { className: string; style?: CSSProperties; children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const node = el.current
    if (!node || on) return
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setOn(true), { rootMargin: '400px 0px' })
    io.observe(node)
    return () => io.disconnect()
  }, [on])
  return (
    <div ref={el} className={className} style={style}>
      {on ? children : null}
    </div>
  )
}

/* ───────────────────────── the hero ───────────────────────── */

/** The outcome first; the price lives once, in the buy bar right under it. */
export function Hero() {
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="focus-in text-balance text-[clamp(38px,4.8vw,68px)] font-normal leading-[1.03] tracking-[-0.055em] text-ink">
        Ship an AI product that looks funded.
        <span className="block text-quiet">Without hiring a designer.</span>
      </h1>
      <p className="rise mt-6 max-w-[600px] text-balance text-[16px] leading-[1.6] text-ink-3" style={{ animationDelay: '120ms' }}>
        Every screen an AI product needs, designed and working: support inbox, agent dashboard, run traces, workflows, evals, onboarding. Your coding agent installs them as code you own.
      </p>
    </div>
  )
}

/** Harbor's screens as a plain list, for the "what you unlock" grid. */
export const HARBOR = CHAPTERS.map(({ name, href, line, kind }) => ({ name, href, line, kind }))
