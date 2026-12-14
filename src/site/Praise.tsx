'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { ProBadge } from '@/site/home/long/parts'
import { voice } from '@/site/quotes'

const PRAISE: { id: string; what: string; lit: string[] }[] = [
  { id: 'brennan', what: 'Builds AI agents', lit: ['first stop for agent workflows', 'the motion is the best I’ve seen in a kit'] },
  { id: 'tyler', what: 'Le Domestique', lit: ['build extremely fast'] },
  { id: 'josh', what: 'Nuanced', lit: ['ship rich UI experiences faster'] },
  { id: 'sergi', what: 'Software factory', lit: ['I haven’t seen any other component library like it'] },
]
const PRAISE_MS = 7000

function lights(text: string, lit: string[]) {
  const parts: ReactNode[] = []
  let rest = text
  let key = 0
  while (rest) {
    const hits = lit.map((l) => ({ l, i: rest.indexOf(l) })).filter((h) => h.i >= 0).sort((x, y) => x.i - y.i)
    const h = hits[0]
    if (!h) {
      parts.push(rest)
      break
    }
    if (h.i) parts.push(rest.slice(0, h.i))
    parts.push(
      <span key={key++} className="text-ink">
        {h.l}
      </span>,
    )
    rest = rest.slice(h.i + h.l.length)
  }
  return parts
}

export function Praise({ className = 'rise mt-14 sm:mt-16', delay = 260 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  const [at, setAt] = useState(0)
  const [held, setHeld] = useState(false)
  const [still, setStill] = useState(false)
  const ring = useRef<SVGCircleElement>(null)

  useEffect(() => {
    if (reduce || held || still) {
      if (ring.current) ring.current.style.strokeDashoffset = '0'
      return
    }
    let start = performance.now()
    let raf = 0
    const go = (now: number) => {
      if (document.hidden) start += 16
      const t = Math.min(1, (now - start) / PRAISE_MS)
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - t)
      if (t >= 1) setAt((i) => (i + 1) % PRAISE.length)
      else raf = requestAnimationFrame(go)
    }
    raf = requestAnimationFrame(go)
    return () => cancelAnimationFrame(raf)
  }, [at, held, still, reduce])

  return (
    <section aria-label="What Pro customers say" className={`${className} flex w-full max-w-[820px] flex-col items-center text-center`} style={{ animationDelay: `${delay}ms` }} onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <div role="tablist" aria-label="Pro customers" className="flex items-center gap-3">
        {PRAISE.map((p, i) => {
          const v = voice(p.id)
          const on = i === at
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="praise-quote"
              aria-label={v.name}
              onClick={() => {
                setStill(true)
                setAt(i)
              }}
              className="ring-focus relative grid size-12 place-items-center rounded-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.photo} alt="" width={40} height={40} className={`size-10 rounded-full object-cover transition-[filter,opacity] duration-300 ${on ? '' : 'opacity-55 grayscale'}`} />
              {on && (
                <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
                  <circle cx="24" cy="24" r="22.5" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
                  <circle ref={ring} cx="24" cy="24" r="22.5" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: still || held || reduce ? 0 : 1 }} />
                </svg>
              )}
            </button>
          )
        })}
      </div>

      <div id="praise-quote" role="tabpanel" className="mt-7 grid w-full">
        {PRAISE.map((p, i) => {
          const v = voice(p.id)
          const on = i === at
          return (
            <figure key={p.id} aria-hidden={!on} className={`col-start-1 row-start-1 flex flex-col items-center transition-[opacity,transform,filter] duration-500 [transition-timing-function:cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none ${on ? 'opacity-100' : 'pointer-events-none translate-y-1.5 opacity-0 blur-[2px]'}`}>
              <blockquote className="text-balance text-[clamp(20px,2.3vw,28px)] leading-[1.35] tracking-[-0.022em] text-quiet">“{lights(v.text, p.lit)}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-2 text-[13px] text-ink-3">
                <span className="text-ink">{v.name}</span>
                <ProBadge />
                <span aria-hidden>·</span>
                <span>{p.what}</span>
              </figcaption>
            </figure>
          )
        })}
      </div>
    </section>
  )
}
