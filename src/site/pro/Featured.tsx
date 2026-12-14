'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Face } from '@/site/VoiceRail'
import { VOICES, byline } from '@/site/quotes'

const PICKS = ['tyler', 'brennan', 'sergi', 'josh']
const MS = 6000
const W = 248
const GAP = 8
const COPIES = 5
const slide = { duration: 0.9, ease: [0.32, 0.72, 0, 1] as const }

export function Featured() {
  const people = PICKS.map((id) => VOICES.find((v) => v.id === id)).filter((v) => v !== undefined)
  const n = people.length
  const row = Array.from({ length: COPIES * n }, (_, i) => people[i % n])
  const [pos, setPos] = useState(2 * n)
  const [snap, setSnap] = useState(false)
  const [held, setHeld] = useState(false)
  const [width, setWidth] = useState(0)
  const reduce = useReducedMotion()
  const frame = useRef<HTMLDivElement>(null)
  const at = pos % n

  useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    setWidth(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (held || reduce) return
    const t = window.setTimeout(() => setPos((p) => p + 1), MS)
    return () => window.clearTimeout(t)
  }, [pos, held, reduce])

  useEffect(() => {
    if (!snap) return
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false)))
    return () => cancelAnimationFrame(r)
  }, [snap])

  const settle = () => {
    if (pos >= 3 * n || pos < n) {
      setSnap(true)
      setPos(2 * n + (pos % n))
    }
  }

  const x = width / 2 - (pos * (W + GAP) + W / 2)

  return (
    <div className="flex flex-col items-center" onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div id="featured-quote" role="tabpanel" className="grid w-full max-w-[720px]">
        {people.map((v, i) => {
          const on = i === at
          return (
            <blockquote
              key={v.id}
              aria-hidden={!on}
              className={`col-start-1 row-start-1 self-center text-balance text-center text-[clamp(20px,2vw,24px)] leading-[1.45] tracking-[-0.02em] text-ink transition-[opacity,transform] motion-reduce:transition-none ${on ? 'translate-y-0 opacity-100 delay-150 duration-500' : 'pointer-events-none translate-y-1 opacity-0 duration-300'}`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.32, 0.72, 0, 1)' }}
            >
              “{v.text}”
            </blockquote>
          )
        })}
      </div>

      <div ref={frame} className="relative mt-12 w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_22%,black_78%,transparent)]">
        <motion.div
          role="tablist"
          aria-label="People"
          className="flex w-max"
          style={{ gap: GAP }}
          initial={false}
          animate={{ x }}
          transition={snap || reduce || !width ? { duration: 0 } : slide}
          onAnimationComplete={settle}
        >
          {row.map((v, i) => {
            const on = i === pos
            return (
              <button
                key={i}
                type="button"
                role="tab"
                tabIndex={on ? 0 : -1}
                aria-selected={on}
                aria-controls="featured-quote"
                aria-label={v.name}
                onClick={() => setPos(i)}
                style={{ width: W }}
                className={`ring-focus flex shrink-0 items-center gap-3 rounded-[12px] px-3.5 py-3 text-left ${snap ? '' : 'transition-[background-color,opacity] duration-500'} ${on ? 'bg-surface-2 opacity-100' : 'opacity-35 hover:opacity-60'}`}
              >
                <Face v={v} size={32} ring={false} className={snap ? '' : 'transition-[filter] duration-500'} />
                <span className="min-w-0 text-[13px] leading-[18px]">
                  <span className="block truncate font-medium text-ink">{v.name}</span>
                  <span className="block truncate text-[12px] text-ink-3">{byline(v)}</span>
                </span>
              </button>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
