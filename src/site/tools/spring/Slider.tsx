'use client'

import { useRef } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'

/** Pointer capture keeps a drag alive outside the element. It can throw for a pointer that's already gone. */
export function capture(el: Element, id: number) {
  try {
    el.setPointerCapture(id)
  } catch {
    /* The drag still works while the pointer stays over the element. */
  }
}

/* One row: the label and its value on a line, a hairline track under it with a small knob. Drag anywhere on the
   track, or use the keys: arrows step, Shift+arrows take ten steps, Home and End jump to the ends. */
export function Slider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  format: (v: number) => string
  onChange: (v: number) => void
}) {
  const track = useRef<HTMLDivElement>(null)
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v / step) * step))
  const at = Math.min(1, Math.max(0, (value - min) / (max - min)))

  const fromPointer = (e: PointerEvent) => {
    const r = track.current?.getBoundingClientRect()
    if (!r) return
    onChange(clamp(min + ((e.clientX - r.left) / r.width) * (max - min)))
  }

  const onKey = (e: KeyboardEvent) => {
    const big = e.shiftKey ? 10 : 1
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowUp' ? value + step * big
      : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? value - step * big
      : e.key === 'Home' ? min
      : e.key === 'End' ? max
      : null
    if (next === null) return
    e.preventDefault()
    onChange(clamp(next))
  }

  return (
    <div className="py-2">
      <div className="flex items-baseline justify-between">
        <span className="f-type-12 text-ink-2">{label}</span>
        <span className="tnum f-type-12 text-ink">{format(value)}</span>
      </div>
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={format(value)}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          capture(e.currentTarget, e.pointerId)
          fromPointer(e)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e)
        }}
        className="ring-focus group relative mt-1.5 flex h-5 cursor-pointer touch-none items-center rounded-[6px] pointer-coarse:h-9"
      >
        <span className="absolute inset-x-0 h-[2px] rounded-full bg-[var(--line-strong)]" />
        <span className="absolute left-0 h-[2px] rounded-full bg-[var(--ink-2)]" style={{ width: `${at * 100}%` }} />
        <span
          className="absolute size-3 -translate-x-1/2 rounded-full bg-[var(--surface)] shadow-[0_0_0_1px_var(--line-strong),0_1px_2px_rgba(0,0,0,0.12)] transition-transform duration-150 group-active:scale-110"
          style={{ left: `${at * 100}%` }}
        />
      </div>
    </div>
  )
}
