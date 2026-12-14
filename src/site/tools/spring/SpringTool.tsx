'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode, RefObject } from 'react'
import { motion, useMotionValue, useReducedMotion } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { Segmented, Tabs } from '@/ui/Choice'
import { Button } from '@/ui/Button'
import { tap } from '@/lab/lib/feel'
import { PRESETS, cssLinear, dampingRatio, simulate, toFeel, toPhysics } from './spring'
import type { Physics, Sample, Target } from './spring'
import { Slider, capture } from './Slider'
import { CodeView, buildCode, codeText } from './CodeView'
import type { Field } from './CodeView'

/* The spring animation generator. One spring drives everything on screen: the stage plays it on real interface
   moments, the curve draws it, the code prints it. The stage runs on our own simulation, so the dot on the curve
   and the object on the stage are always the same number.

   Performance: the clock is a motion value, not React state. Every frame it writes transforms straight to the
   elements that move; React renders only when the spring or a setting changes. The clock stops off screen. */

type Moment = 'sheet' | 'toggle' | 'toast' | 'card' | 'throw'
type Mode = 'feel' | 'physics'
type Throw = { x0: number; y0: number; vx: number; vy: number; at: number }
type Path2 = { x: Sample[]; y: Sample[]; settle: number }

const MOMENTS: { value: Moment; label: string }[] = [
  { value: 'sheet', label: 'Sheet' },
  { value: 'toggle', label: 'Toggle' },
  { value: 'toast', label: 'Toast' },
  { value: 'card', label: 'Card' },
  { value: 'throw', label: 'Throw' },
]

const TARGETS: { value: Target; label: string }[] = [
  { value: 'motion', label: 'Motion' },
  { value: 'css', label: 'CSS' },
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'swiftui', label: 'SwiftUI' },
  { value: 'waapi', label: 'WAAPI' },
]

const START = PRESETS.find((p) => p.id === 'move')!.spring
// The presets never change, so their settle times are worked out once.
const PRESET_SETTLE = Object.fromEntries(PRESETS.map((p) => [p.id, simulate(p.spring).settle]))
const same = (a: Physics, b: Physics) => Math.abs(a.stiffness - b.stiffness) < 0.6 && Math.abs(a.damping - b.damping) < 0.6 && Math.abs(a.mass - b.mass) < 0.02
const ms = (s: number) => `${Math.round(s * 1000)} ms`

/* Progress of a spring run from 0 to 1, at time t, read from its samples. Past the end it's at rest. */
const at = (samples: Sample[], t: number) => {
  if (t <= 0) return 0
  const i = Math.round(t / 0.001)
  return i >= samples.length ? 1 : 1 - samples[i].x
}

/* A throw back to the notch: both axes simulated once, read by time. */
function throwPath(s: Physics, th: Throw): Path2 {
  const x = simulate(s, th.x0, th.vx, 4)
  const y = simulate(s, th.y0, th.vy, 4)
  return { x: x.samples, y: y.samples, settle: Math.max(x.settle, y.settle) }
}
const read = (samples: Sample[], t: number) => {
  const i = Math.round(t / 0.001)
  return i >= samples.length ? 0 : samples[Math.max(0, i)].x
}

/** A motion value worked out from another, outside React renders. The function may close over fresh props. */
function useDerived<S, T>(source: MotionValue<S>, fn: (v: S) => T): MotionValue<T> {
  const out = useMotionValue<T>(fn(source.get()))
  const fnRef = useRef(fn)
  useLayoutEffect(() => {
    fnRef.current = fn
    out.set(fn(source.get()))
  })
  useEffect(() => source.on('change', (v) => out.set(fnRef.current(v))), [source, out])
  return out
}

/* The stage clock, in seconds. It plays once each time `epoch` changes, only while the tool is on screen, and stops
   after `stopAfter`. When it isn't playing it rests far past the end, so everything shows its settled state. A long
   pause (a background tab) doesn't jump the animation forward. */
const REST = 99
function useClock(run: boolean, root: RefObject<HTMLElement | null>, epoch: string, stopAfter: number) {
  const clock = useMotionValue(REST)
  // Read through a ref, so a new length doesn't restart a play that's already running.
  const stopRef = useRef(stopAfter)
  useLayoutEffect(() => {
    stopRef.current = stopAfter
  })
  useEffect(() => {
    if (!run) {
      clock.set(REST)
      return
    }
    clock.set(0)
    let raf = 0
    let last = 0
    let elapsed = 0
    let visible = true
    const tick = (now: number) => {
      if (last) elapsed += Math.min(0.1, (now - last) / 1000)
      last = now
      clock.set(elapsed)
      if (elapsed > stopRef.current) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(tick)
    }
    const start = () => {
      if (raf || !visible) return
      last = 0
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    if (root.current) io.observe(root.current)
    start()
    return () => {
      io.disconnect()
      stop()
    }
  }, [run, root, epoch, clock])
  return clock
}

export function SpringTool() {
  const reduce = !!useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [spring, setSpring] = useState<Physics>(START)
  const [pinned, setPinned] = useState<Physics | null>(null)
  const [mode, setMode] = useState<Mode>('feel')
  const [moment, setMoment] = useState<Moment>('sheet')
  const [target, setTarget] = useState<Target>('motion')
  const [copied, setCopied] = useState<'code' | 'link' | null>(null)
  const [thrown, setThrown] = useState<Throw | null>(null)
  const [replays, setReplays] = useState(0)
  const [ready, setReady] = useState(false)

  // Read a shared spring from the address on first load: ?s=420&d=38&m=1
  useEffect(() => {
    // After the first paint, so the server render and hydration agree.
    const id = requestAnimationFrame(() => {
      const q = new URLSearchParams(window.location.search)
      const s = Number(q.get('s'))
      const d = Number(q.get('d'))
      const m = Number(q.get('m') ?? 1)
      if (s > 0 && d > 0 && m > 0) setSpring({ stiffness: Math.min(1000, s), damping: Math.min(100, d), mass: Math.min(5, m) })
      setReady(true)
    })
    return () => cancelAnimationFrame(id)
  }, [])

  // Keep the address in step, quietly, so the link is always the spring on screen.
  useEffect(() => {
    if (!ready) return
    const id = setTimeout(() => {
      const q = new URLSearchParams(window.location.search)
      q.set('s', String(spring.stiffness))
      q.set('d', String(spring.damping))
      q.set('m', String(spring.mass))
      window.history.replaceState(null, '', `${window.location.pathname}?${q}`)
    }, 300)
    return () => clearTimeout(id)
  }, [spring, ready])

  const sim = useMemo(() => simulate(spring), [spring])
  const simA = useMemo(() => (pinned ? simulate(pinned) : null), [pinned])
  const throwB = useMemo(() => (thrown ? throwPath(spring, thrown) : null), [spring, thrown])
  const throwA = useMemo(() => (thrown && pinned ? throwPath(pinned, thrown) : null), [pinned, thrown])

  const span = Math.max(sim.settle, simA?.settle ?? 0)
  const throwMode = moment === 'throw'
  // Nothing plays by itself. The stage plays once when you change something (a value, a preset, a moment), when you
  // press Replay, or when you throw. While a value is being dragged it holds still; once the value rests for a moment
  // it plays the new spring from the start.
  const springKey = `${spring.stiffness}|${spring.damping}|${spring.mass}|${pinned?.stiffness}|${pinned?.damping}`
  const [tuned, setTuned] = useState(springKey)
  useEffect(() => {
    const id = setTimeout(() => setTuned(springKey), 260)
    return () => clearTimeout(id)
  }, [springKey])
  const epoch = `${tuned}|${moment}|${thrown?.at ?? 0}|${replays}`
  const [firstEpoch] = useState(epoch)
  const run = !reduce && epoch !== firstEpoch && (!throwMode || !!thrown)
  const clock = useClock(run, root, epoch, throwMode ? 4.2 : span + 0.4)

  // Where each spring is now: 0 is closed, 1 is open, past 1 is overshoot.
  const progressAt = (samples: Sample[], c: number) => (reduce ? 1 : at(samples, c))
  const pB = useDerived(clock, (c) => progressAt(sim.samples, c))
  const pA = useDerived(clock, (c) => (simA ? progressAt(simA.samples, c) : 1))

  const feel = toFeel(spring)
  const ratio = dampingRatio(spring)
  const easing = useMemo(() => cssLinear(sim.samples, sim.settle), [sim])
  const points = useMemo(() => easing.slice('linear('.length, -1).split(', '), [easing])
  const lines = useMemo(() => buildCode(target, points), [target, points])
  const settleMs = Math.round(sim.settle * 1000)
  const values: Record<Field, number> = { stiffness: spring.stiffness, damping: spring.damping, mass: spring.mass, ms: settleMs }
  const code = codeText(lines, values, points)

  // A number dragged in the code. Duration stretches the same spring in time, so its bounce stays the same.
  const scrub = (field: Field, v: number) => {
    if (field === 'ms') {
      const f = v / Math.max(1, settleMs)
      setSpring({ stiffness: Math.round((spring.stiffness / (f * f)) * 10) / 10, damping: Math.round((spring.damping / f) * 10) / 10, mass: spring.mass })
    } else setSpring({ ...spring, [field]: v })
  }
  const active = PRESETS.find((p) => same(p.spring, spring))

  const copy = async (what: 'code' | 'link') => {
    try {
      await navigator.clipboard.writeText(what === 'code' ? code : window.location.href)
      tap()
      setCopied(what)
      setTimeout(() => setCopied(null), 1400)
    } catch {
      /* Clipboard refused: nothing to show, the text is still on screen to select. */
    }
  }

  // The curve: progress over time. During a throw it's the real throw, on the axis it travelled furthest,
  // read as progress back to the notch, so the kick of your release shows in the line.
  const throwing = throwMode && !!thrown && !!throwB
  const axis = (path: Path2) => {
    const useX = Math.abs(thrown!.x0) >= Math.abs(thrown!.y0)
    const x0 = (useX ? thrown!.x0 : thrown!.y0) || 1
    return (useX ? path.x : path.y).map((s) => ({ t: s.t, x: s.x / x0 }))
  }
  const curveB = throwing ? axis(throwB!) : sim.samples
  const curveA = throwing ? (throwA ? axis(throwA) : null) : (simA?.samples ?? null)
  const curveT = throwing ? Math.min(4, Math.max(throwB!.settle, throwA?.settle ?? 0)) : span
  const curveSettle = throwing ? throwB!.settle : sim.settle
  const split = !!pinned && !throwMode

  // The dot on the curve rides along while something plays, and hides at rest.
  const dot = useDerived(clock, (c): number | null => {
    if (reduce || c >= REST) return null
    if (throwMode) return throwing ? c : null
    return c <= span + 0.3 ? c : null
  })

  const codeDot = useDerived(dot, (d) => (throwMode ? null : d))

  const pick = PRESETS.find((p) => p.id === active?.id)

  return (
    <div ref={root} className="overflow-hidden rounded-[12px] border border-line bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* Stage: the product window sits straight on the canvas, with the controls floating over it. */}
        <div className="relative flex min-w-0 flex-col border-b border-line bg-[var(--surface-2)] lg:border-b-0 lg:border-r">
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 pt-3 sm:h-12 sm:flex-nowrap sm:pt-0">
            <div className="w-full min-w-0 sm:w-auto">
              <Segmented size="sm" full label="Moment" options={MOMENTS} value={moment} onChange={(m) => { setMoment(m); setThrown(null) }} />
            </div>
            <div className="-mr-1 ml-auto flex shrink-0 items-center gap-1">
              {!throwMode && (
                <Button variant="ghost" size="sm" onClick={() => { tap(); setReplays((n) => n + 1) }} disabled={reduce}>
                  Replay
                </Button>
              )}
              {/* Comparing two lanes needs room, so it starts from tablet width up. */}
              <span className="hidden sm:contents">
                <Button variant="ghost" size="sm" onClick={() => { tap(); setPinned(pinned ? null : spring) }}>
                  {pinned ? 'Unpin A' : 'Pin as A'}
                </Button>
              </span>
              <Button variant="ghost" size="sm" onClick={() => copy('link')} done={copied === 'link' ? 'Copied' : undefined}>
                Share
              </Button>
            </div>
          </div>
          <div className="relative grid h-[420px] sm:h-[460px] lg:h-auto lg:min-h-[640px] lg:flex-1" style={{ gridTemplateColumns: split ? '1fr 1fr' : '1fr' }}>
            {split && simA && (
              <Lane label="A" sub={ms(simA.settle)} quiet>
                <MomentView moment={moment} p={pA} compact />
              </Lane>
            )}
            <Lane label={pinned ? 'B' : null} sub={pinned ? ms(sim.settle) : null}>
              {throwMode ? (
                <ThrowPad
                  clock={clock}
                  path={throwB}
                  ghost={pinned ? throwA : null}
                  reduce={reduce}
                  onGrab={() => setThrown(null)}
                  onRelease={(th) => setThrown({ ...th, at: performance.now() })}
                />
              ) : (
                <MomentView moment={moment} p={pB} compact={split} />
              )}
            </Lane>
            {reduce && (
              <p className="absolute inset-x-0 bottom-3 text-center f-type-12 text-ink-3">Reduced motion is on, so the stage holds still. The curve still shows the spring.</p>
            )}
          </div>
        </div>

        {/* Inspector: the curve, the springs to start from, the two numbers that matter, then the code. */}
        <div className="flex min-w-0 flex-col">
          <div className="border-b border-line px-4 pb-3 pt-4">
            <Curve b={curveB} a={curveA} span={curveT} settle={curveSettle} dot={dot} feel={throwing ? null : feel} onShape={(f) => setSpring(toPhysics(f, spring.mass))} />
            <div className="mt-2 flex items-baseline justify-between f-type-12">
              <span className="text-ink-2">
                Settles in <span className="tnum text-ink">{curveSettle >= 5.99 ? '6 s+' : ms(curveSettle)}</span>
              </span>
              <span className="tnum text-ink-3">
                Bounce {Math.round(feel.bounce * 100)}% · ratio {ratio.toFixed(2)}
              </span>
            </div>
            {ratio < 0.12 && <p className="mt-2 f-type-12 text-warn-ink">Very little damping: this spring rings for a long time.</p>}
          </div>

          <div className="border-b border-line px-4 py-3">
            <div role="group" aria-label="Detent's springs" className="flex flex-wrap gap-1">
              {PRESETS.map((p) => {
                const on = active?.id === p.id
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => { tap(); setSpring(p.spring) }}
                    className={`ring-focus h-7 rounded-[6px] px-2 f-type-12 transition-colors duration-150 pointer-coarse:h-9 ${
                      on ? 'bg-[var(--surface-2)] text-ink shadow-[inset_0_0_0_0.5px_var(--line-strong)]' : 'text-ink-3 hover:bg-[var(--surface-2)] hover:text-ink-2'
                    }`}
                  >
                    {p.id}
                  </button>
                )
              })}
            </div>
            <p className="mt-2 truncate f-type-12 text-ink-3">
              {pick ? (
                <>
                  <span className="text-ink-2">{pick.use}</span> · <span className="tnum">{ms(PRESET_SETTLE[pick.id])}</span>
                </>
              ) : (
                'Your own spring. Pick one above to start again.'
              )}
            </p>
          </div>

          <div className="border-b border-line px-4 pb-2 pt-3">
            <Segmented size="sm" full label="Describe the spring by" options={[{ value: 'feel', label: 'Feel' }, { value: 'physics', label: 'Physics' }]} value={mode} onChange={setMode} />
            {/* Two sliders in both modes, so switching moves nothing. Mass stays tunable by dragging it in the code. */}
            <div className="mt-1">
              {mode === 'feel' ? (
                <>
                  <Slider label="Duration" value={feel.duration} min={0.1} max={1.5} step={0.01} format={(v) => `${v.toFixed(2)} s`} onChange={(v) => setSpring(toPhysics({ duration: v, bounce: feel.bounce }, spring.mass))} />
                  <Slider label="Bounce" value={feel.bounce} min={0} max={0.9} step={0.01} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => setSpring(toPhysics({ duration: feel.duration, bounce: v }, spring.mass))} />
                </>
              ) : (
                <>
                  <Slider label="Stiffness" value={spring.stiffness} min={10} max={1000} step={1} format={(v) => String(Math.round(v))} onChange={(v) => setSpring({ ...spring, stiffness: v })} />
                  <Slider label="Damping" value={spring.damping} min={1} max={100} step={0.5} format={(v) => v.toFixed(1)} onChange={(v) => setSpring({ ...spring, damping: v })} />
                </>
              )}
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-2 border-b border-line pl-2 pr-3">
              <div className="min-w-0 overflow-x-auto [scrollbar-width:none] max-sm:[&_.f-tabs]:gap-3">
                <Tabs label="Code for" options={TARGETS} value={target} onChange={setTarget} />
              </div>
              <Button variant="primary" size="sm" onClick={() => copy('code')} done={copied === 'code' ? 'Copied' : undefined}>
                Copy
              </Button>
            </div>
            <CodeView lines={lines} values={values} points={points} settle={sim.settle} dot={codeDot} onScrub={scrub} />
          </div>
        </div>
      </div>
    </div>
  )
}

function Lane({ label, sub, quiet = false, children }: { label: string | null; sub: string | null; quiet?: boolean; children: ReactNode }) {
  return (
    <div className={`relative flex min-w-0 items-center justify-center overflow-hidden ${quiet ? 'border-r border-line' : ''}`}>
      {label && (
        <span className="absolute left-3 top-3 z-10 flex items-center gap-1.5 f-type-12">
          <span className={quiet ? 'text-ink-3' : 'text-ink'}>{label}</span>
          <span className="tnum text-ink-3">{sub}</span>
        </span>
      )}
      {children}
    </div>
  )
}

/* The curve, which is also the control. Progress over time, the target as a hairline, the settle point marked,
   and a dot that travels with the stage. The handle sits on the spring's peak: drag it sideways to change the
   duration and up or down to change the bounce. A pinned spring draws behind, dashed. */
function Curve({
  b,
  a,
  span,
  settle,
  dot,
  feel,
  onShape,
}: {
  b: Sample[]
  a: Sample[] | null
  span: number
  settle: number
  /** Where the travelling dot is, in seconds along the curve, or null to hide it. Read every frame. */
  dot: MotionValue<number | null>
  feel: { duration: number; bounce: number } | null
  onShape: (f: { duration: number; bounce: number }) => void
}) {
  const W = 348
  const H = 168
  const pad = { t: 16, b: 20 }
  const svg = useRef<SVGSVGElement>(null)
  const frozen = useRef<{ T: number; top: number; low: number; px: number; py: number; d0: number; tp0: number } | null>(null)
  const [held, setHeld] = useState<{ T: number; top: number; low: number } | null>(null)
  const dragging = held !== null

  const peakOf = (s: Sample[]) => s.reduce((m, p) => (1 - p.x > m.v ? { t: p.t, v: 1 - p.x } : m), { t: 0, v: 0 })
  const pk = peakOf(b)
  const live = {
    T: Math.max(0.05, span * 1.2),
    top: Math.max(1.2, pk.v + 0.04, a ? peakOf(a).v + 0.04 : 0),
    low: Math.min(0, ...b.map((p) => 1 - p.x), ...(a ?? []).map((p) => 1 - p.x)),
  }
  // While dragging, the axes hold still, so the handle follows the pointer instead of the scale moving under it.
  const { T, top, low } = held ?? live
  const X = (time: number) => (Math.min(time, T) / T) * W
  const Y = (v: number) => pad.t + (1 - (v - low) / (top - low)) * (H - pad.t - pad.b)
  const path = (s: Sample[]) => {
    const step = Math.max(1, Math.round(s.length / 240))
    let d = ''
    for (let i = 0; i < s.length && s[i].t <= T; i += step) d += `${d ? 'L' : 'M'}${X(s[i].t).toFixed(1)},${Y(1 - s[i].x).toFixed(1)}`
    return d + `L${X(T).toFixed(1)},${Y(1).toFixed(1)}`
  }
  const dotX = useDerived(dot, (d) => (d === null ? -10 : X(Math.min(d, T))))
  const dotY = useDerived(dot, (d) => {
    if (d === null) return -10
    const tt = Math.min(d, T)
    return Y(tt >= b.length * 0.001 ? 1 : 1 - b[Math.max(0, Math.round(tt / 0.001))].x)
  })
  const dotO = useDerived(dot, (d) => (d === null ? 0 : 1))
  // The axes and paths only change with the spring, not with the clock.

  // The handle: on the peak when it overshoots, else where it reaches the target.
  const overshoot = pk.v - 1
  const reach = b.find((p) => 1 - p.x >= 0.98)?.t ?? settle
  const hT = overshoot > 0.002 ? pk.t : reach
  const hV = overshoot > 0.002 ? pk.v : 1

  // Time ticks every 100 or 200 ms, whichever keeps them apart.
  const every = T > 1.2 ? 0.5 : T > 0.6 ? 0.2 : 0.1
  const ticks = Array.from({ length: Math.floor(T / every) }, (_, i) => (i + 1) * every).filter((x) => X(x) < W - 24)

  const toLocal = (e: { clientX: number; clientY: number }) => {
    const r = svg.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }
  }
  const shapeFrom = (x: number, y: number) => {
    const f = frozen.current
    if (!f || !feel) return
    // Sideways: the peak's time scales with the duration, so the duration follows the pointer's time.
    const tNew = Math.max(0.02, (x / W) * f.T)
    const duration = Math.min(1.5, Math.max(0.1, f.d0 * (tNew / Math.max(0.001, f.tp0))))
    // Up and down: overshoot sets the damping ratio, overshoot = e^(−ζπ/√(1−ζ²)).
    const v = f.low + (1 - (y - pad.t) / (H - pad.t - pad.b)) * (f.top - f.low)
    const o = Math.min(0.8, v - 1)
    const zeta = o <= 0.0005 ? 1 : -Math.log(o) / Math.sqrt(Math.PI ** 2 + Math.log(o) ** 2)
    onShape({ duration: Math.round(duration * 100) / 100, bounce: Math.min(0.9, Math.max(0, Math.round((1 - zeta) * 100) / 100)) })
  }

  return (
    <div className="relative">
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${H}`}
        className={`block h-auto w-full touch-none select-none overflow-visible ${dragging ? 'cursor-grabbing' : ''}`}
        role="img"
        aria-label={`Spring curve, settles in ${Math.round(settle * 1000)} milliseconds`}
      >
        {ticks.map((x) => (
          <g key={x}>
            <line x1={X(x)} x2={X(x)} y1={Y(0)} y2={Y(0) + 3} stroke="var(--line-strong)" />
            <text x={X(x)} y={H - 4} fontSize={9.5} fill="var(--ink-3)" textAnchor="middle" className="tnum">
              {Math.round(x * 1000)}
            </text>
          </g>
        ))}
        <line x1={0} x2={W} y1={Y(1)} y2={Y(1)} stroke="var(--line-strong)" strokeWidth={1} strokeDasharray="2 3" />
        <line x1={0} x2={W} y1={Y(0)} y2={Y(0)} stroke="var(--line)" strokeWidth={1} />
        {overshoot > 0.002 && <path d={`M${X(hT)},${Y(1)} L${X(hT)},${Y(hV)}`} stroke="var(--line-strong)" strokeWidth={1} />}
        {settle < T && <line x1={X(settle)} x2={X(settle)} y1={Y(1) - 8} y2={Y(0)} stroke="var(--line-strong)" strokeWidth={1} strokeDasharray="1 2" />}
        {a && <path d={path(a)} fill="none" stroke="var(--ink-3)" strokeWidth={1.25} strokeDasharray="3 3" />}
        <path d={path(b)} fill="none" stroke="var(--ink)" strokeWidth={1.5} strokeLinejoin="round" />
        <motion.circle cx={dotX} cy={dotY} r={3} fill="var(--accent)" style={{ opacity: dotO }} />
      </svg>
      {overshoot > 0.002 && (
        <span className="tnum pointer-events-none absolute f-type-12 text-ink-3" style={{ left: `${(X(hT) / W) * 100}%`, top: `${(Y(hV) / H) * 100}%`, transform: 'translate(10px, -130%)' }}>
          +{Math.round(overshoot * 100)}%
        </span>
      )}
      {settle < T && (
        <span className="tnum pointer-events-none absolute f-type-12 text-ink-2" style={{ left: `${(X(settle) / W) * 100}%`, top: `${(Y(1) / H) * 100}%`, transform: 'translate(-50%, -150%)' }}>
          {Math.round(settle * 1000)} ms
        </span>
      )}
      {feel && (
        <div
          role="slider"
          tabIndex={0}
          aria-label="Spring shape: left and right change the duration, up and down change the bounce"
          aria-valuetext={`Duration ${feel.duration.toFixed(2)} seconds, bounce ${Math.round(feel.bounce * 100)}%`}
          aria-valuenow={Math.round(feel.bounce * 100)}
          onPointerDown={(e) => {
            capture(e.currentTarget, e.pointerId)
            const l = toLocal(e)
            frozen.current = { ...live, px: l.x, py: l.y, d0: feel.duration, tp0: hT }
            setHeld(live)
            tap()
          }}
          onPointerMove={(e) => {
            if (!frozen.current) return
            const l = toLocal(e)
            shapeFrom(l.x, l.y)
          }}
          onPointerUp={() => {
            frozen.current = null
            setHeld(null)
          }}
          onPointerCancel={() => {
            frozen.current = null
            setHeld(null)
          }}
          onKeyDown={(e) => {
            const big = e.shiftKey ? 5 : 1
            const d = e.key === 'ArrowRight' ? 0.01 : e.key === 'ArrowLeft' ? -0.01 : 0
            const bn = e.key === 'ArrowUp' ? 0.01 : e.key === 'ArrowDown' ? -0.01 : 0
            if (!d && !bn) return
            e.preventDefault()
            onShape({ duration: Math.min(1.5, Math.max(0.1, feel.duration + d * big)), bounce: Math.min(0.9, Math.max(0, feel.bounce + bn * big)) })
          }}
          className={`ring-focus group absolute -ml-3 -mt-3 grid size-6 cursor-grab touch-none place-items-center rounded-full ${dragging ? 'cursor-grabbing' : ''}`}
          style={{ left: `${(X(hT) / W) * 100}%`, top: `${(Y(hV) / H) * 100}%` }}
        >
          <span className={`size-3 rounded-full border-[1.5px] border-[var(--ink)] bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.15)] transition-transform duration-150 group-hover:scale-125 ${dragging ? 'scale-125' : ''}`} />
        </div>
      )}
    </div>
  )
}

/* The interface moments, each inside a small product window so the motion reads in context. Each takes progress p
   as a motion value, which runs 0 to 1 and past it when the spring overshoots, and turns it into transforms. */
function MomentView({ moment, p, compact }: { moment: Moment; p: MotionValue<number>; compact: boolean }) {
  const title = moment === 'toggle' ? 'Settings' : moment === 'card' ? 'Runs' : 'Tickets'
  const meta = moment === 'toggle' ? 'Saved' : moment === 'card' ? '6 runs' : 'All open'
  return (
    <AppWindow title={title} meta={meta} nav={title} compact={compact}>
      {moment === 'sheet' && <SheetMoment p={p} />}
      {moment === 'toggle' && <ToggleMoment p={p} />}
      {moment === 'toast' && <ToastMoment p={p} />}
      {moment === 'card' && <CardMoment p={p} />}
    </AppWindow>
  )
}

const PANEL = 'rounded-[8px] border border-line bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,0,0.22)]'
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

function AppWindow({ title, meta, nav, compact, children }: { title: string; meta: string; nav: string; compact: boolean; children: ReactNode }) {
  const items: [string, string?][] = [['Inbox', '3'], ['Tickets', '12'], ['Runs'], ['Approvals', '2'], ['Settings']]
  return (
    <div className="absolute inset-4 mx-auto flex max-w-[880px] overflow-hidden rounded-[8px] border border-line bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_-24px_rgba(0,0,0,0.18)] sm:inset-6 lg:inset-8">
      {!compact && (
        <aside className="hidden w-[152px] shrink-0 flex-col border-r border-line bg-[var(--surface-2)] px-2 py-2.5 sm:flex">
          <div className="mb-2 flex h-7 items-center gap-2 px-2">
            <span className="grid size-4 place-items-center rounded-[4px] bg-ink f-type-12 text-[9px] font-medium text-[var(--surface)]">H</span>
            <span className="f-type-12 font-medium text-ink">Halo Support</span>
          </div>
          {items.map(([label, count]) => (
            <div key={label} className={`flex h-7 items-center justify-between rounded-[6px] px-2 f-type-12 ${label === nav ? 'bg-surface text-ink shadow-[0_0_0_0.5px_var(--line-strong)]' : 'text-ink-3'}`}>
              <span>{label}</span>
              {count && <span className="tnum text-ink-3">{count}</span>}
            </div>
          ))}
        </aside>
      )}
      <div className="relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-10 shrink-0 items-center justify-between border-b border-line px-4">
          <span className="f-type-13 font-medium text-ink">{title}</span>
          <span className="f-type-12 text-ink-3">{meta}</span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  )
}

const TICKETS = [
  ['Hana Mori', 'Charged twice for the December invoice', 'Needs you'],
  ['Jonas Weber', 'Export to CSV drops the last column', 'Agent'],
  ['Ruth Okafor', 'Can I move my seat to a new workspace?', 'Agent'],
  ['Arjun Rao', 'Refund for the unused annual plan', 'Agent'],
  ['Sofia Lund', 'SSO login loops back to the start page', 'Agent'],
  ['Ben Carter', 'Invoice shows the wrong company name', 'Done'],
  ['Ivy Chen', 'Webhook retries stop after the third attempt', 'Agent'],
  ['Mei Tanaka', 'Add a second admin to our workspace', 'Done'],
  ['Leo Martin', 'API key rotated but old key still works', 'Agent'],
  ['Nora Haddad', 'Usage page shows yesterday twice', 'Done'],
  ['Omar Diaz', 'Cancel the trial before it renews', 'Done'],
]

function Rows() {
  return (
    <ul className="w-full">
      {TICKETS.map(([who, what, state]) => (
        <li key={who} className="flex h-9 items-center gap-3 border-b border-line px-4 f-type-12">
          <span className="w-[76px] shrink-0 truncate text-ink">{who}</span>
          <span className="min-w-0 flex-1 truncate text-ink-3">{what}</span>
          <span className={`shrink-0 ${state === 'Needs you' ? 'text-warn-ink' : 'text-ink-3'}`}>{state}</span>
        </li>
      ))}
    </ul>
  )
}

function SheetMoment({ p }: { p: MotionValue<number> }) {
  const y = useDerived(p, (v) => `${(1 - v) * 106}%`)
  const scrim = useDerived(p, (v) => clamp01(v) * 0.08)
  return (
    <>
      <Rows />
      <motion.div className="absolute inset-0 bg-black" style={{ opacity: scrim }} />
      <motion.div className={`absolute inset-x-3 bottom-0 rounded-b-none will-change-transform ${PANEL}`} style={{ y }}>
        <div className="mx-auto mt-2 h-1 w-8 rounded-full bg-[var(--line-strong)]" />
        <div className="px-5 pb-5 pt-3">
          <p className="f-type-13 font-medium text-ink">Refund $48.00 to Hana Mori?</p>
          <p className="mt-1 f-type-12 text-ink-3">The duplicate charge on Dec 2 goes back to the card ending 4242.</p>
          <div className="mt-4 flex justify-end gap-2">
            <span className="f-btn inline-flex h-7 items-center px-2.5 f-type-12" data-variant="secondary">Not now</span>
            <span className="f-btn inline-flex h-7 items-center px-2.5 f-type-12" data-variant="primary">Refund</span>
          </div>
        </div>
      </motion.div>
    </>
  )
}

function ToggleMoment({ p }: { p: MotionValue<number> }) {
  const x = useDerived(p, (v) => v * 20)
  // The track fades to ink as the knob crosses the middle.
  const on = useDerived(p, (v) => clamp01((v - 0.35) / 0.3))
  const rows: [string, string, boolean | null][] = [
    ['Answer simple tickets', 'Agents reply without review', true],
    ['Auto-approve refunds under $50', 'Larger refunds still ask you', null],
    ['Escalate angry customers', 'Hand off to a person at once', false],
    ['Draft replies for hard tickets', 'You send them after a look', true],
    ['Tag tickets by topic', 'Billing, bugs, accounts and more', true],
    ['Close solved tickets', 'After three quiet days', false],
  ]
  // A settings page, read from the top like the real one: the live switch sits second, where the eye lands.
  return (
    <div className="p-4">
      <p className="mb-2 px-1 f-type-12 text-ink-3">Agent rules</p>
      <div className="overflow-hidden rounded-[8px] border border-line">
        {rows.map(([label, hint, fixed]) => {
          const live = fixed === null
          return (
            <div key={label} className={`flex items-center gap-4 border-b border-line px-4 last:border-b-0 ${live ? 'h-[68px] bg-[var(--surface-2)]' : 'h-14'}`}>
              <div className="min-w-0 flex-1">
                <p className={`truncate ${live ? 'f-type-13 text-ink' : 'f-type-12 text-ink-2'}`}>{label}</p>
                <p className="truncate f-type-12 text-ink-3">{hint}</p>
              </div>
              {live ? (
                <div className="relative h-7 w-12 shrink-0 overflow-hidden rounded-full bg-[var(--line-strong)]">
                  <motion.span className="absolute inset-0 bg-ink" style={{ opacity: on }} />
                  <motion.div className="absolute left-0.5 top-0.5 size-6 rounded-full bg-surface shadow-[0_1px_3px_rgba(0,0,0,0.22)] will-change-transform" style={{ x }} />
                </div>
              ) : (
                <div className="relative h-5 w-9 shrink-0 rounded-full opacity-60" style={{ background: fixed ? 'var(--ink)' : 'var(--line-strong)' }}>
                  <div className="absolute top-0.5 size-4 rounded-full bg-surface" style={{ left: fixed ? 18 : 2 }} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ToastMoment({ p }: { p: MotionValue<number> }) {
  const y = useDerived(p, (v) => (1 - v) * -110)
  const opacity = useDerived(p, (v) => clamp01(v * 1.6))
  return (
    <>
      <Rows />
      <div className="absolute right-3 top-3 w-[min(300px,calc(100%-24px))]">
        <motion.div className={`flex items-center gap-3 px-3.5 py-3 will-change-transform ${PANEL}`} style={{ y, opacity }}>
          <span className="size-2 shrink-0 rounded-full bg-ok" />
          <div className="min-w-0 flex-1">
            <p className="f-type-13 text-ink">Refund sent</p>
            <p className="truncate f-type-12 text-ink-3">$48.00 to Hana Mori</p>
          </div>
          <span className="f-type-12 text-ink-2">Undo</span>
        </motion.div>
      </div>
    </>
  )
}

const CARD_OPEN = 162
const CARD_SHUT = 48

/* The run that opens is drawn at full size and revealed with clip-path, so nothing is laid out again per frame.
   Its border is a separate frame that scales to the visible height. It sits last, so nothing below has to move. */
function CardMoment({ p }: { p: MotionValue<number> }) {
  const h = (v: number) => Math.max(36, CARD_SHUT + v * (CARD_OPEN - CARD_SHUT))
  const clip = useDerived(p, (v) => `inset(0 0 ${Math.max(0, CARD_OPEN - h(v))}px 0 round 8px)`)
  const edge = useDerived(p, (v) => h(v) - 12)
  const detail = useDerived(p, (v) => clamp01((v - 0.4) * 2))
  const runs = [
    ['Account access', '8 sec'],
    ['Plan changes', '19 sec'],
    ['Invoice copies', '5 sec'],
    ['Billing questions', '3 sec'],
    ['Bug reports', '41 sec'],
  ]
  return (
    <div className="space-y-2 p-4">
      <p className="px-1 f-type-12 text-ink-3 max-sm:hidden">Today</p>
      {/* A phone's window is short, so only the last two runs show there and the run that opens stays in view. */}
      {runs.map(([name, time], i) => (
        <div key={name} className={`h-12 items-center gap-3 rounded-[8px] border border-line px-4 ${i < runs.length - 2 ? 'hidden sm:flex' : 'flex'}`}>
          <span className="size-2 rounded-full bg-ok" />
          <span className="flex-1 truncate f-type-13 text-ink-2">{name}</span>
          <span className="tnum f-type-12 text-ink-3">{time}</span>
        </div>
      ))}
      <div className="relative" style={{ height: CARD_OPEN }}>
        <motion.div className="absolute inset-0 overflow-hidden rounded-[8px] border-x border-t border-line bg-surface will-change-[clip-path]" style={{ clipPath: clip }}>
          <div className="flex h-12 items-center gap-3 px-4">
            <span className="size-2 rounded-full bg-[var(--accent)]" />
            <span className="flex-1 truncate f-type-13 text-ink">Refund triage</span>
            <span className="tnum f-type-12 text-ink-3">12 sec</span>
          </div>
          <motion.div className="space-y-2 border-t border-line px-4 py-3 f-type-12" style={{ opacity: detail }}>
            {[
              ['Read ticket', 'Hana Mori, charged twice'],
              ['Checked Stripe', '2 charges on Dec 2'],
              ['Asked for approval', '$48.00 refund'],
              ['Refunded', 'Card ending 4242'],
            ].map(([a, b]) => (
              <div key={a} className="flex justify-between gap-3">
                <span className="text-ink-2">{a}</span>
                <span className="truncate text-ink-3">{b}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
        {/* The bottom edge of the open card, riding the clip. */}
        <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-3 rounded-b-[8px] border-x border-b border-line will-change-transform" style={{ y: edge }} />
      </div>
    </div>
  )
}

/* The throw. Grab the square anywhere, fling it, let go: it springs back to the notch with your release velocity.
   Velocity is read from the last ~80ms of pointer movement. Every frame writes transforms straight to the square,
   its trail and the pinned ghost; React renders only on grab and release. */
function ThrowPad({
  clock,
  path,
  ghost,
  reduce,
  onGrab,
  onRelease,
}: {
  clock: MotionValue<number>
  path: Path2 | null
  ghost: Path2 | null
  reduce: boolean
  onGrab: () => void
  onRelease: (t: { x0: number; y0: number; vx: number; vy: number }) => void
}) {
  const puck = useRef<HTMLDivElement>(null)
  const ghostEl = useRef<HTMLSpanElement>(null)
  const trail = useRef<(HTMLSpanElement | null)[]>([])
  const pos = useRef({ x: 0, y: 0 })
  const origin = useRef<{ px: number; py: number; x: number; y: number } | null>(null)
  const recent = useRef<{ x: number; y: number; t: number }[]>([])
  const [touched, setTouched] = useState(false)
  const TRAIL = 9

  const place = (el: HTMLElement | null, x: number, y: number, opacity?: number) => {
    if (!el) return
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    if (opacity !== undefined) el.style.opacity = String(opacity)
  }

  // While a throw plays, the clock moves the square, its trail and the ghost.
  useEffect(() => {
    const paint = (c: number) => {
      if (origin.current || !path) return
      const x = read(path.x, c)
      const y = read(path.y, c)
      pos.current = { x, y }
      place(puck.current, x, y)
      for (let k = 0; k < TRAIL; k++) {
        const tt = c - (k + 1) * 0.035
        const show = !reduce && tt >= 0 && c < path.settle + 0.3
        place(trail.current[k], show ? read(path.x, tt) : 0, show ? read(path.y, tt) : 0, show ? 0.22 * (1 - k / TRAIL) : 0)
      }
      if (ghost) place(ghostEl.current, read(ghost.x, c), read(ghost.y, c), 1)
    }
    paint(clock.get())
    return clock.on('change', paint)
  }, [clock, path, ghost, reduce])

  const hideTrail = () => trail.current.forEach((el) => place(el, 0, 0, 0))

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    capture(e.currentTarget, e.pointerId)
    origin.current = { px: e.clientX, py: e.clientY, x: pos.current.x, y: pos.current.y }
    recent.current = [{ ...pos.current, t: performance.now() }]
    hideTrail()
    if (ghostEl.current) ghostEl.current.style.opacity = '0'
    if (!touched) setTouched(true)
    onGrab()
  }
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const o = origin.current
    if (!o) return
    const x = o.x + e.clientX - o.px
    const y = o.y + e.clientY - o.py
    const now = performance.now()
    recent.current = [...recent.current.filter((s) => now - s.t < 80), { x, y, t: now }]
    pos.current = { x, y }
    place(puck.current, x, y)
  }
  const up = () => {
    const o = origin.current
    if (!o) return
    origin.current = null
    const tr = recent.current
    const last = tr[tr.length - 1]
    const first = tr[0]
    const dt = Math.max(0.016, (last.t - first.t) / 1000)
    const cap = (v: number) => Math.max(-6000, Math.min(6000, v))
    tap()
    onRelease({ x0: last.x, y0: last.y, vx: cap((last.x - first.x) / dt), vy: cap((last.y - first.y) / dt) })
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span aria-hidden className="absolute size-[72px] rounded-[14px] border border-dashed border-[var(--line-strong)]" />
      {Array.from({ length: TRAIL }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            trail.current[i] = el
          }}
          aria-hidden
          className="pointer-events-none absolute size-14 rounded-[12px] border border-[var(--ink)] opacity-0 will-change-transform"
        />
      ))}
      {ghost && <span ref={ghostEl} aria-hidden className="absolute size-14 rounded-[12px] border border-[var(--ink-3)] opacity-0 will-change-transform" />}
      <div
        ref={puck}
        role="button"
        tabIndex={0}
        aria-label="Throw the square: drag it and let go, or press Enter to flick it"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return
          e.preventDefault()
          tap()
          if (!touched) setTouched(true)
          onRelease({ x0: 140, y0: -60, vx: 0, vy: 0 })
        }}
        className="ring-focus absolute size-14 cursor-grab touch-none rounded-[12px] bg-ink shadow-[0_2px_8px_rgba(0,0,0,0.18)] will-change-transform active:cursor-grabbing"
      />
      {!touched && <p className="pointer-events-none absolute bottom-5 f-type-12 text-ink-3">Drag the square and let go</p>}
    </div>
  )
}
