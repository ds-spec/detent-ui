'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, RefObject } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ease } from '@/lab/lib/motion'
import { Button } from '@/ui/Button'

/**
 * The signature moment of every primitive page: hover the specimen and it is measured like a blueprint.
 * Every number is read from the rendered element (offsets and computed style), never typed in,
 * so the spec can't drift from the component.
 */

type M = { x: number; y: number; w: number; h: number; pl: number; pr: number; r: number; pill: boolean; type: string; room: number }

const minus = (n: number) => (n < 0 ? `−${Math.abs(n)}` : `${n}`)
const ink = 'var(--accent)'
const GAP = 18

function read(el: HTMLElement): M {
  const cs = getComputedStyle(el)
  const fs = parseFloat(cs.fontSize)
  const ls = cs.letterSpacing === 'normal' ? 0 : Math.round((parseFloat(cs.letterSpacing) / fs) * 1000) / 1000
  const family = /inter/i.test(cs.fontFamily) ? 'Inter' : cs.fontFamily.split(',')[0].replace(/["']/g, '')
  const h = el.offsetHeight
  const r = parseFloat(cs.borderTopLeftRadius) || 0
  const field = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement ? el : el.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea')
  const text = field ? field.value || field.placeholder : el.textContent
  return {
    x: el.offsetLeft,
    y: el.offsetTop,
    w: el.offsetWidth,
    h,
    pl: Math.round(parseFloat(cs.paddingLeft) || 0),
    pr: Math.round(parseFloat(cs.paddingRight) || 0),
    r: Math.min(r, h / 2),
    pill: r >= h / 2,
    type: text && /\S/.test(text) ? `${family} ${cs.fontWeight} · ${Math.round(fs)}/${Math.round(parseFloat(cs.lineHeight)) || '–'} · ${minus(ls)}em` : '',
    room: ((el.offsetParent as HTMLElement | null)?.offsetWidth ?? 0) - el.offsetLeft - el.offsetWidth,
  }
}

function Label({ style, children }: { style: CSSProperties; children: ReactNode }) {
  return (
    <span className="absolute bg-surface px-1 font-mono text-[11px] leading-[14px] whitespace-nowrap" style={{ color: ink, ...style }}>
      {children}
    </span>
  )
}

/** A dimension line with end ticks. Horizontal when h is omitted. */
function Dim({ x, y, w, h, i, still }: { x: number; y: number; w?: number; h?: number; i: number; still: boolean }) {
  const across = w !== undefined
  return (
    <motion.span
      className="absolute"
      style={{ left: x, top: y, width: across ? w : 1, height: across ? 1 : h, background: ink, opacity: 0.8 }}
      initial={still ? { opacity: 0 } : { [across ? 'scaleX' : 'scaleY']: 0, opacity: 0 }}
      animate={{ scaleX: 1, scaleY: 1, opacity: 0.8 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{ duration: 0.32, ease: ease.out, delay: i * 0.05 }}
    >
      <span className="absolute" style={across ? { left: 0, top: -3, width: 1, height: 7, background: ink } : { top: 0, left: -3, height: 1, width: 7, background: ink }} />
      <span className="absolute" style={across ? { right: 0, top: -3, width: 1, height: 7, background: ink } : { bottom: 0, left: -3, height: 1, width: 7, background: ink }} />
    </motion.span>
  )
}

function Guide({ x, y, h }: { x: number; y: number; h: number }) {
  return <span className="absolute border-l border-dashed" style={{ left: x, top: y, height: h, borderColor: 'color-mix(in oklch, var(--accent) 40%, transparent)' }} />
}

function Overlay({ m, still }: { m: M; still: boolean }) {
  const below = m.y + m.h + GAP
  const right = m.x + m.w
  const pads = m.pl >= 2 || m.pr >= 2
  const typeBelow = below + (pads ? 30 : 4)
  return (
    <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.2 }}>
      <Dim x={m.x} y={m.y - GAP} w={m.w} i={0} still={still} />
      <Label style={{ left: m.x + m.w / 2, top: m.y - GAP - 16, transform: 'translateX(-50%)' }}>{m.w}</Label>

      <Dim x={m.x - GAP} y={m.y} h={m.h} i={1} still={still} />
      <Label style={{ left: m.x - GAP - 6, top: m.y + m.h / 2, transform: 'translate(-100%, -50%)' }}>{m.h}</Label>

      {pads && (
        <>
          <Guide x={m.x} y={m.y + m.h} h={GAP + 4} />
          <Guide x={m.x + m.pl} y={m.y + m.h} h={GAP + 4} />
          <Guide x={right - m.pr} y={m.y + m.h} h={GAP + 4} />
          <Guide x={right} y={m.y + m.h} h={GAP + 4} />
          <Dim x={m.x} y={below} w={m.pl} i={2} still={still} />
          <Dim x={right - m.pr} y={below} w={m.pr} i={3} still={still} />
          <Label style={{ left: m.x + m.pl / 2, top: below + 8, transform: 'translateX(-50%)' }}>{m.pl}</Label>
          <Label style={{ left: right - m.pr / 2, top: below + 8, transform: 'translateX(-50%)' }}>{m.pr}</Label>
        </>
      )}

      {m.r > 0 && (
        <>
          <svg className="absolute overflow-visible" style={{ left: right - m.r, top: m.y }} width={m.r} height={m.r} aria-hidden>
            <motion.path
              d={`M0 0.5 A${m.r - 0.5} ${m.r - 0.5} 0 0 1 ${m.r - 0.5} ${m.r}`}
              fill="none"
              stroke={ink}
              strokeWidth={1.5}
              initial={{ pathLength: still ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3, ease: ease.out, delay: 0.2 }}
            />
          </svg>
          <Label style={{ left: right + 6, top: m.y - 16 }}>{m.pill ? 'r pill' : `r ${m.r}`}</Label>
        </>
      )}

      {m.type &&
        (m.room > GAP + 26 + m.type.length * 6.8 + 16 ? (
          <>
            <Dim x={right + GAP} y={m.y + m.h / 2} w={20} i={4} still={still} />
            <Label style={{ left: right + GAP + 26, top: m.y + m.h / 2, transform: 'translateY(-50%)' }}>{m.type}</Label>
          </>
        ) : (
          <Label style={{ left: m.x + m.w / 2, top: typeBelow, transform: 'translateX(-50%)' }}>{m.type}</Label>
        ))}
    </motion.div>
  )
}

export type Pick = { label: string; options: string[]; value: string; set: (v: string) => void }

export function Spec({ picks = [], height = 320, children }: { picks?: Pick[]; height?: number; children: (ref: RefObject<HTMLElement | null>) => ReactNode }) {
  const [hover, setHover] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [m, setM] = useState<M | null>(null)
  const el = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion() ?? false
  const key = picks.map((p) => p.value).join('|')

  const measure = useCallback(() => {
    if (el.current) setM(read(el.current))
  }, [])

  useLayoutEffect(measure, [measure, key])

  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) setPinned(true)
    document.fonts?.ready.then(measure)
    const ro = new ResizeObserver(measure)
    if (el.current) {
      ro.observe(el.current)
      if (el.current.parentElement) ro.observe(el.current.parentElement)
    }
    addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      removeEventListener('resize', measure)
    }
  }, [measure])

  const show = (hover || pinned) && m

  return (
    <section>
      <div
        className="relative isolate overflow-hidden rounded-[8px] bg-surface shadow-border"
        style={{ height }}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return
          measure()
          setHover(true)
        }}
        onPointerLeave={() => setHover(false)}
        onInput={measure}
      >
        {picks.length > 0 && (
          <div className="absolute inset-x-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2">
            {picks.map((p) => (
              <div key={p.label} className="flex gap-0.5" role="group" aria-label={p.label}>
                {p.options.map((o) => (
                  <Button key={o} size="sm" variant="ghost" aria-pressed={p.value === o} onClick={() => p.set(o)} className={o.length > 2 ? 'capitalize' : ''}>
                    {o}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center">{children(el)}</div>

        <AnimatePresence>{show && <Overlay key="spec" m={m} still={reduce} />}</AnimatePresence>

        <div className="absolute inset-x-4 bottom-3 z-10 flex items-center justify-between gap-4">
          <p className="text-[12px] text-ink-3">Every number is read from the rendered element.</p>
          <Button size="sm" variant="ghost" aria-pressed={pinned} onClick={() => setPinned((p) => !p)}>
            {pinned ? 'Pinned' : 'Pin spec'}
          </Button>
        </div>
      </div>
    </section>
  )
}
