'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { spring } from '@/lab/lib/motion'
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import type { MotionValue } from 'motion/react'
import { RollingText } from '@/lab/ui/RollingText'
import type { Target } from './spring'
import { capture } from './Slider'

/* Live code. The code under the generator is also a control: every blue number can be dragged sideways (or nudged
   with the arrow keys) and the stage, the curve and the link follow. While the stage plays, the point of the CSS
   linear() easing that's playing right now lights up, and the gutter marks its line, so the code, the curve and
   the stage show the same moment. What you copy is exactly what you see. */

export type Field = 'stiffness' | 'damping' | 'mass' | 'ms'

type Tok =
  | { k: 'txt'; v: string; tone?: 'key' | 'punct' | 'str' | 'note' }
  | { k: 'num'; field: Field }
  | { k: 'pt'; i: number }

const t = (v: string, tone?: 'key' | 'punct' | 'str' | 'note'): Tok => ({ k: 'txt', v, tone })
const n = (field: Field): Tok => ({ k: 'num', field })

/* perPx: how far one pixel of drag moves the value, about one step every few pixels, like scrubbing in a design tool. */
export const FIELDS: Record<Field, { label: string; min: number; max: number; step: number; perPx: number; format: (v: number) => string }> = {
  stiffness: { label: 'Stiffness', min: 10, max: 1000, step: 1, perPx: 1, format: (v) => String(Math.round(v * 10) / 10) },
  damping: { label: 'Damping', min: 1, max: 100, step: 0.5, perPx: 0.1, format: (v) => String(Math.round(v * 10) / 10) },
  mass: { label: 'Mass', min: 0.1, max: 5, step: 0.05, perPx: 0.01, format: (v) => String(Math.round(v * 100) / 100) },
  ms: { label: 'Duration in ms', min: 60, max: 4000, step: 5, perPx: 2, format: (v) => String(Math.round(v)) },
}

const PER_LINE = 5

/** linear( ... ) laid out a few points per line, each point its own token so it can light up. */
function linearLines(points: string[], indent: string): Tok[][] {
  const rows: Tok[][] = []
  for (let r = 0; r * PER_LINE < points.length; r++) {
    const row: Tok[] = [t(indent)]
    for (let c = 0; c < PER_LINE; c++) {
      const i = r * PER_LINE + c
      if (i >= points.length) break
      row.push({ k: 'pt', i })
      if (i < points.length - 1) row.push(t(c === PER_LINE - 1 ? ',' : ', ', 'punct'))
    }
    rows.push(row)
  }
  return rows
}

/** The code for a target, as lines of tokens. */
export function buildCode(target: Target, points: string[]): Tok[][] {
  switch (target) {
    case 'motion':
      return [
        [t('<'), t('motion.div', 'key')],
        [t('  animate', 'key'), t('={{ ', 'punct'), t('y'), t(': ', 'punct'), t('0'), t(' }}', 'punct')],
        [t('  transition', 'key'), t('={{', 'punct')],
        [t('    type', 'key'), t(': ', 'punct'), t('"spring"', 'str'), t(',', 'punct')],
        [t('    stiffness', 'key'), t(': ', 'punct'), n('stiffness'), t(',', 'punct')],
        [t('    damping', 'key'), t(': ', 'punct'), n('damping'), t(',', 'punct')],
        [t('    mass', 'key'), t(': ', 'punct'), n('mass'), t(',', 'punct')],
        [t('  }}', 'punct')],
        [t('/>')],
      ]
    case 'css':
      return [
        [t('.sheet', 'key'), t(' {', 'punct')],
        [t('  transition', 'key'), t(': ', 'punct'), t('transform '), n('ms'), t('ms linear('), t('', 'punct')],
        ...linearLines(points, '    '),
        [t('  );', 'punct')],
        [t('}', 'punct')],
      ]
    case 'tailwind':
      return [
        [t('/* globals.css */', 'note')],
        [t('@theme', 'key'), t(' {', 'punct')],
        [t('  --ease-spring', 'key'), t(': ', 'punct'), t('linear(')],
        ...linearLines(points, '    '),
        [t('  );', 'punct')],
        [t('}', 'punct')],
        [t('')],
        [t('<div '), t('class', 'key'), t('="', 'str'), t('transition-transform duration-[', 'str'), n('ms'), t('ms] ease-spring', 'str'), t('"', 'str'), t(' />')],
      ]
    case 'swiftui':
      return [
        [t('.animation', 'key'), t('(', 'punct')],
        [t('  .interpolatingSpring', 'key'), t('(', 'punct')],
        [t('    mass', 'key'), t(': ', 'punct'), n('mass'), t(',', 'punct')],
        [t('    stiffness', 'key'), t(': ', 'punct'), n('stiffness'), t(',', 'punct')],
        [t('    damping', 'key'), t(': ', 'punct'), n('damping')],
        [t('  ),', 'punct')],
        [t('  value', 'key'), t(': ', 'punct'), t('isOpen')],
        [t(')', 'punct')],
      ]
    case 'waapi':
      return [
        [t('el', 'key'), t('.animate(', 'punct')],
        [t('  [{ ', 'punct'), t('transform', 'key'), t(': ', 'punct'), t('"translateY(100%)"', 'str'), t(' }, { ', 'punct'), t('transform', 'key'), t(': ', 'punct'), t('"translateY(0)"', 'str'), t(' }],', 'punct')],
        [t('  {', 'punct')],
        [t('    duration', 'key'), t(': ', 'punct'), n('ms'), t(',', 'punct')],
        [t('    easing', 'key'), t(': ', 'punct'), t('`linear(', 'str')],
        ...linearLines(points, '      '),
        [t('    )`', 'str')],
        [t('  }', 'punct')],
        [t(')', 'punct')],
      ]
  }
}

/** The same code as plain text, for the clipboard. */
export function codeText(lines: Tok[][], values: Record<Field, number>, points: string[]) {
  return lines
    .map((line) => line.map((tok) => (tok.k === 'txt' ? tok.v : tok.k === 'num' ? FIELDS[tok.field].format(values[tok.field]) : points[tok.i])).join(''))
    .join('\n')
}

const TONE = { key: 'text-ink', punct: 'text-ink-3', str: 'text-ink-2', note: 'text-ink-3 italic' } as const

export function CodeView({
  lines,
  values,
  points,
  settle,
  dot,
  onScrub,
}: {
  lines: Tok[][]
  values: Record<Field, number>
  points: string[]
  settle: number
  /** Seconds into the playing spring, or null when nothing is opening. Read every frame. */
  dot: MotionValue<number | null>
  onScrub: (field: Field, value: number) => void
}) {
  const pts = useRef<(HTMLSpanElement | null)[]>([])
  const gutter = useRef<(HTMLSpanElement | null)[]>([])
  const box = useRef<HTMLPreElement>(null)
  const [dragging, setDragging] = useState<Field | null>(null)

  // Light up the playing point. Points already passed read a step brighter than those still to come.
  useEffect(() => {
    // Which line each point sits on, for the gutter marker.
    const lineOf: number[] = []
    lines.forEach((line, li) => line.forEach((tok) => tok.k === 'pt' && (lineOf[tok.i] = li)))
    let current = -2
    let held = false
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pre0 = box.current
    const hold = () => (held = true)
    const free = () => (held = false)
    pre0?.addEventListener('pointerenter', hold)
    pre0?.addEventListener('pointerleave', free)
    const last = points.length - 1
    const paint = (d: number | null) => {
      const at = d === null || last < 1 ? -1 : Math.min(last, Math.round((d / settle) * last))
      if (at === current) return
      pts.current.forEach((el, i) => {
        if (!el) return
        el.dataset.state = at < 0 ? 'rest' : i < at ? 'done' : i === at ? 'now' : 'next'
      })
      gutter.current.forEach((el, li) => {
        if (el) el.dataset.on = at >= 0 && lineOf[at] === li ? 'true' : 'false'
      })
      // Long code scrolls inside its box: keep the playing line in view, without moving the page.
      const row = at >= 0 ? gutter.current[lineOf[at]] : null
      const pre = box.current
      if (row && pre && !held) {
        const top = row.getBoundingClientRect().top - pre.getBoundingClientRect().top
        if (top < 24 || top > pre.clientHeight - 44) pre.scrollTo({ top: pre.scrollTop + top - pre.clientHeight / 2 + 10, behavior: reduce ? 'auto' : 'smooth' })
      }
      current = at
    }
    paint(dot.get())
    const off = dot.on('change', paint)
    return () => {
      off()
      pre0?.removeEventListener('pointerenter', hold)
      pre0?.removeEventListener('pointerleave', free)
    }
  }, [dot, points, settle, lines])

  return (
    <div className="relative min-h-[208px] flex-1">
      <pre ref={box} className="absolute inset-0 overflow-auto overscroll-contain py-3 font-mono text-[12.5px] leading-[20px] text-ink">
        <code className="grid">
          {lines.map((line, li) => (
            <span key={li} className="flex pr-4">
              <span
                ref={(el) => {
                  gutter.current[li] = el
                }}
                data-on="false"
                aria-hidden
                className="tnum relative w-11 shrink-0 select-none pr-4 text-right text-[11px] text-ink-3/60 transition-colors duration-100 data-[on=true]:text-[var(--accent-ink)] data-[on=true]:before:absolute data-[on=true]:before:inset-y-1 data-[on=true]:before:left-0 data-[on=true]:before:w-[2px] data-[on=true]:before:rounded-r-full data-[on=true]:before:bg-[var(--accent)]"
              >
                {li + 1}
              </span>
              <span className="whitespace-pre">
                {line.map((tok, ti) =>
                  tok.k === 'txt' ? (
                    <span key={ti} className={tok.tone ? TONE[tok.tone] : ''}>
                      {tok.v}
                    </span>
                  ) : tok.k === 'num' ? (
                    <Num key={ti} field={tok.field} value={values[tok.field]} live={dragging === tok.field} onDrag={setDragging} onChange={(v) => onScrub(tok.field, v)} />
                  ) : (
                    <span
                      key={ti}
                      ref={(el) => {
                        pts.current[tok.i] = el
                      }}
                      data-state="rest"
                      className="rounded-[3px] transition-colors duration-100 data-[state=done]:text-ink-2 data-[state=next]:text-ink-3 data-[state=now]:bg-[color-mix(in_oklch,var(--accent)_14%,transparent)] data-[state=now]:text-[var(--accent-ink)] data-[state=rest]:text-ink-2"
                    >
                      {points[tok.i]}
                    </span>
                  ),
                )}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

/* One editable number. Drag sideways to change it (about one step every few pixels; Shift for fine steps), or
   focus it and use the arrow keys. While it's held, a small dark readout floats just past the end of its line with the
   name and where the value sits in its range, so the code itself never moves or gets covered. */
function Num({ field, value, live, onDrag, onChange }: { field: Field; value: number; live: boolean; onDrag: (f: Field | null) => void; onChange: (v: number) => void }) {
  const spec = FIELDS[field]
  const el = useRef<HTMLSpanElement>(null)
  const start = useRef<{ x: number; v: number } | null>(null)
  const [at, setAt] = useState<{ x: number; y: number } | null>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const clamp = (v: number) => Math.min(spec.max, Math.max(spec.min, Math.round(v / spec.step) * spec.step))

  // The readout sits just past the end of the number's line, where code is usually empty space.
  const spot = () => {
    const r = el.current?.getBoundingClientRect()
    const line = el.current?.parentElement?.getBoundingClientRect()
    return r && line ? { x: Math.round(line.right + 14), y: Math.round(r.top + r.height / 2) } : null
  }
  const place = () => setAt(spot())
  const down = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (e.button !== 0) return
    e.preventDefault()
    capture(e.currentTarget, e.pointerId)
    start.current = { x: e.clientX, v: value }
    document.documentElement.style.cursor = 'ew-resize'
    document.documentElement.style.userSelect = 'none'
    place()
    onDrag(field)
  }
  const move = (e: ReactPointerEvent<HTMLSpanElement>) => {
    const s = start.current
    if (!s) return
    const next = clamp(s.v + (e.clientX - s.x) * spec.perPx * (e.shiftKey ? 0.2 : 1))
    if (next !== value) onChange(next)
  }
  const up = () => {
    if (!start.current) return
    start.current = null
    document.documentElement.style.cursor = ''
    document.documentElement.style.userSelect = ''
    setAt(null)
    onDrag(null)
  }
  const key = (e: KeyboardEvent<HTMLSpanElement>) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    onChange(clamp(value + dir * spec.step * (e.shiftKey ? 1 : 10)))
  }
  // The line's length changes with the digits, so keep the readout just past it.
  useLayoutEffect(() => {
    if (!live || !start.current) return
    const next = spot()
    const box = readout.current
    if (next && box) {
      box.style.left = `${next.x}px`
      box.style.top = `${next.y}px`
    }
  }, [value, live])

  const share = (value - spec.min) / (spec.max - spec.min)
  return (
    <>
      <span
        ref={el}
        role="slider"
        tabIndex={0}
        aria-label={spec.label}
        aria-valuemin={spec.min}
        aria-valuemax={spec.max}
        aria-valuenow={value}
        aria-valuetext={spec.format(value)}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        data-live={live}
        className="ring-focus relative -mx-[3px] inline-flex h-5 cursor-ew-resize touch-none select-none items-center rounded-[4px] px-[3px] align-top text-[var(--accent-ink)] transition-[background-color] duration-150 after:absolute after:inset-x-[3px] after:bottom-[1px] after:border-b after:border-dotted after:border-[color-mix(in_oklch,var(--accent)_55%,transparent)] hover:bg-[color-mix(in_oklch,var(--accent)_9%,transparent)] data-[live=true]:bg-[color-mix(in_oklch,var(--accent)_13%,transparent)] data-[live=true]:after:opacity-0"
      >
        <RollingText text={spec.format(value)} still={live} />
      </span>
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {live && at && (
              <motion.span
                key="readout"
                ref={readout}
                aria-hidden
                className="pointer-events-none fixed z-[100] flex h-7 -translate-y-1/2 items-center gap-2.5 rounded-[6px] bg-[#18181b] pl-2.5 pr-3 font-sans text-[12px] leading-4 text-white shadow-[0_4px_12px_-2px_rgb(0_0_0/0.25),0_0_0_0.5px_rgb(0_0_0/0.5)] dark:bg-[#2a2a2e] dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.12),0_4px_12px_-2px_rgb(0_0_0/0.6)]"
                style={{ left: at.x, top: at.y, transformOrigin: 'left center' }}
                initial={{ opacity: 0, x: -4, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -2, scale: 0.98, transition: { duration: 0.1 } }}
                transition={spring.snappy}
              >
                <span className="text-white/60">{spec.label}</span>
                <span className="relative h-3 w-20">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/20" />
                  <span className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-white/70" style={{ width: `${share * 100}%` }} />
                  <span className="absolute top-0 h-3 w-[2px] -translate-x-1/2 rounded-full bg-white" style={{ left: `${share * 100}%` }} />
                </span>
              </motion.span>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}
