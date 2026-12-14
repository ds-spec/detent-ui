'use client'

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { PRESETS, simulate } from './spring'
import type { Physics, Sample } from './spring'

/* The live pieces around the generator: the mark in the hero, the race between a spring and an easing curve,
   and the seven Detent springs as tiles. Each runs on the same simulation as the tool, and only while on screen. */

/* One clock for every visual on the page. A single requestAnimationFrame loop runs while at least one visual is on
   screen, and each visual paints itself by writing to the DOM directly, so nothing here re-renders React per frame. */
type Paint = (seconds: number) => void
const painters = new Set<Paint>()
let loopId = 0
const loop = (now: number) => {
  const s = now / 1000
  for (const paint of painters) paint(s)
  loopId = painters.size ? requestAnimationFrame(loop) : 0
}
function join(paint: Paint) {
  painters.add(paint)
  if (!loopId) loopId = requestAnimationFrame(loop)
  return () => {
    painters.delete(paint)
    if (!painters.size && loopId) {
      cancelAnimationFrame(loopId)
      loopId = 0
    }
  }
}

/** Paint `el` from the shared clock while it's on screen. With reduced motion it paints the resting frame once. */
function useTicker<E extends Element>(paint: (seconds: number) => void, still: Paint) {
  const ref = useRef<E>(null)
  const reduce = useReducedMotion()
  const paintRef = useRef(paint)
  const stillRef = useRef(still)
  useLayoutEffect(() => {
    paintRef.current = paint
    stillRef.current = still
  })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduce) {
      stillRef.current(0)
      return
    }
    let leave: (() => void) | null = null
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !leave) leave = join((s) => paintRef.current(s))
      if (!e.isIntersecting && leave) {
        leave()
        leave = null
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      leave?.()
    }
  }, [reduce])
  return ref
}

/* Moves a dot along a track with a transform: the mover is as wide as the track minus the dot, so translateX in
   percent of itself lands the dot exactly at the end. */
const slide = (el: HTMLElement | null, p: number) => {
  if (el) el.style.transform = `translate3d(${(p * 100).toFixed(3)}%, 0, 0)`
}

const at = (s: Sample[], t: number) => {
  if (t <= 0) return 0
  const i = Math.round(t / 0.001)
  return i >= s.length ? 1 : 1 - s[i].x
}

/* Forward, hold, back, hold: the progress of a spring played open and closed. */
function cycle(s: Sample[], settle: number, t: number, hold = 0.6) {
  const half = settle + hold
  return t < half ? at(s, t) : 1 - at(s, t - half)
}

/** The hero mark: a dot that springs into its notch, rests, and goes again. */
export function SpringMark() {
  const sim = useMemo(() => simulate(PRESETS.find((p) => p.id === 'pop')!.spring), [])
  const period = 2 * (sim.settle + 0.9)
  const dot = useRef<HTMLSpanElement>(null)
  const ref = useTicker<HTMLDivElement>(
    (s) => slide(dot.current, cycle(sim.samples, sim.settle, s % period, 0.9)),
    () => slide(dot.current, 1),
  )
  return (
    <div ref={ref} aria-hidden className="relative h-6 w-[88px]">
      <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--line-strong)]" />
      <span className="absolute right-0 top-1/2 h-3 w-[14px] -translate-y-1/2 rounded-[4px] border border-[var(--line-strong)] bg-surface" />
      <span className="absolute inset-y-0 left-0 right-[11px]">
        <span ref={dot} className="absolute inset-0 will-change-transform">
          <span className="absolute left-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-[var(--accent)]" />
        </span>
      </span>
    </div>
  )
}

/* An easing curve as people write it: ease-in-out, solved from its cubic-bezier. */
function easeInOut(x: number) {
  const bez = (t: number, a: number, b: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  let lo = 0
  let hi = 1
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2
    if (bez(mid, 0.42, 0.58) < x) lo = mid
    else hi = mid
  }
  return bez((lo + hi) / 2, 0, 1)
}

const TRAIL = 5

/** A spring and an easing curve over the same distance, with a short trail so the difference in arrival shows. */
export function EaseRace() {
  const sim = useMemo(() => simulate(PRESETS.find((p) => p.id === 'release')!.spring, 1, 0), [])
  const dur = 0.4
  const span = Math.max(sim.settle, dur)
  const hold = 0.7
  const period = 2 * (span + hold)
  const lanes = [
    { label: 'Spring', meta: `release · ${Math.round(sim.settle * 1000)} ms`, fn: (x: number) => at(sim.samples, x), ink: true },
    { label: 'Easing curve', meta: 'ease-in-out · 400 ms', fn: (x: number) => easeInOut(Math.min(1, x / dur)), ink: false },
  ]
  // Per lane: the dot, then its trail.
  const els = useRef<(HTMLSpanElement | null)[][]>(lanes.map(() => []))
  const ref = useTicker<HTMLDivElement>(
    (s) => {
      const half = span + hold
      lanes.forEach((l, i) => {
        const p = (tt: number) => {
          const m = ((tt % period) + period) % period
          return m < half ? l.fn(m) : 1 - l.fn(m - half)
        }
        els.current[i].forEach((el, k) => slide(el, p(s - k * 0.03)))
      })
    },
    () => lanes.forEach((_, i) => els.current[i].forEach((el) => slide(el, 1))),
  )
  return (
    <div ref={ref} className="bg-surface">
      {lanes.map((l, i) => (
        <div key={l.label} className="flex h-16 items-center gap-5 border-b border-line px-5 last:border-b-0">
          <div className="w-[132px] shrink-0">
            <p className="f-type-13 text-ink">{l.label}</p>
            <p className="tnum f-type-12 text-ink-3">{l.meta}</p>
          </div>
          <div className="relative h-4 flex-1">
            <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--line)]" />
            <span className="absolute right-0 top-1/2 h-4 w-px -translate-y-1/2 bg-[var(--line-strong)]" />
            <span className="absolute inset-y-0 left-0 right-3">
              {Array.from({ length: TRAIL + 1 }, (_, k) => (
                <span
                  key={k}
                  ref={(el) => {
                    els.current[i][k] = el
                  }}
                  className="absolute inset-0 will-change-transform"
                  style={{ opacity: k === 0 ? 1 : 0.12 * (1 - (k - 1) / TRAIL) }}
                >
                  <span className={`absolute left-0 top-1/2 size-3 -translate-y-1/2 rounded-full ${l.ink ? 'bg-ink' : 'bg-[var(--ink-3)]'}`} />
                </span>
              ))}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function Tile({ id, use, spring }: { id: string; use: string; spring: Physics }) {
  const W = 200
  const H = 52
  // Everything that depends only on the spring is worked out once; per frame only the dot moves.
  const { sim, T, X, Y, d } = useMemo(() => {
    const sim = simulate(spring)
    const T = sim.settle * 1.25
    const top = Math.max(1.08, ...sim.samples.map((s) => 1 - s.x))
    const X = (x: number) => (Math.min(x, T) / T) * W
    const Y = (v: number) => 4 + (1 - v / top) * (H - 8)
    let d = ''
    const step = Math.max(1, Math.round(sim.samples.length / 120))
    for (let i = 0; i < sim.samples.length && sim.samples[i].t <= T; i += step) d += `${d ? 'L' : 'M'}${X(sim.samples[i].t).toFixed(1)},${Y(1 - sim.samples[i].x).toFixed(1)}`
    d += `L${W},${Y(1).toFixed(1)}`
    return { sim, T, X, Y, d }
  }, [spring])
  const period = T + 0.9
  const dot = useRef<SVGCircleElement>(null)
  const put = (tt: number) => {
    const el = dot.current
    if (!el) return
    el.setAttribute('cx', X(tt).toFixed(2))
    el.setAttribute('cy', Y(at(sim.samples, tt)).toFixed(2))
  }
  const ref = useTicker<HTMLAnchorElement>(
    (s) => put(Math.min(s % period, T)),
    () => put(T),
  )
  const href = `?s=${spring.stiffness}&d=${spring.damping}&m=${spring.mass}#generator`
  return (
    <a ref={ref} href={href} className="ring-focus group flex flex-col gap-3 bg-surface p-4 transition-colors duration-150 hover:bg-[var(--surface-2)]">
      <div className="flex items-baseline justify-between gap-3">
        <span className="f-type-13 text-ink">{id}</span>
        <span className="tnum f-type-12 text-ink-3">
          <span className="group-hover:hidden group-focus-visible:hidden">{Math.round(sim.settle * 1000)} ms</span>
          <span className="hidden text-ink-2 group-hover:inline group-focus-visible:inline">Open ↗</span>
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full overflow-visible" aria-hidden>
        <line x1={0} x2={W} y1={Y(1)} y2={Y(1)} stroke="var(--line)" strokeDasharray="2 3" />
        <path d={d} fill="none" stroke="var(--ink)" strokeWidth={1.25} strokeLinejoin="round" />
        <circle ref={dot} cx={X(T)} cy={Y(1)} r={2.5} fill="var(--accent)" />
      </svg>
      <span className="f-type-12 text-ink-3">{use}</span>
    </a>
  )
}

/** Detent's seven springs, each drawing itself, each opening in the generator. */
export function PresetGrid() {
  return (
    <div className="grid grid-cols-1 gap-px bg-[var(--line)] sm:grid-cols-2 xl:grid-cols-4">
      {PRESETS.map((p) => (
        <Tile key={p.id} id={p.id} use={p.use} spring={p.spring} />
      ))}
      <a href="#generator" className="ring-focus flex flex-col justify-between gap-3 bg-[var(--surface-2)] p-4 transition-colors duration-150 hover:bg-surface">
        <span className="f-type-13 text-ink">Your own</span>
        <span className="f-type-12 text-ink-3">Start from any of these, then drag the curve until it feels right.</span>
        <span className="f-type-12 text-ink-2">Back to the generator ↑</span>
      </a>
    </div>
  )
}
