'use client'

import { useId, useRef } from 'react'
import type { KeyboardEvent, ReactNode, Ref } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { spring } from '@/lab/lib/motion'
import { tap } from '@/lab/lib/feel'

/**
 * Segmented and Tabs on the tokens locked Dec 4. Both pick one of a few, with a marker that slides.
 * Segmented switches how one thing is shown, in place. Tabs switch between views of a page.
 */

export type Option<V extends string> = { value: V; label: ReactNode; icon?: ReactNode; count?: number; disabled?: boolean }

/** Arrow keys move the choice, Home and End jump, and only the chosen item sits in the tab order. */
function useRoving<V extends string>(options: Option<V>[], value: V, onChange: (v: V) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const live = options.filter((o) => !o.disabled)
  const onKeyDown = (e: KeyboardEvent) => {
    const i = live.findIndex((o) => o.value === value)
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    let next = -1
    if (step) next = (i + step + live.length) % live.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = live.length - 1
    if (next < 0) return
    e.preventDefault()
    const v = live[next].value
    onChange(v)
    refs.current[options.findIndex((o) => o.value === v)]?.focus()
  }
  return { refs, onKeyDown }
}

const SEG = {
  sm: { box: 'h-7 f-type-12', item: 'h-6 px-2.5 gap-1.5' },
  md: { box: 'h-8 f-type-13', item: 'h-7 px-3 gap-1.5' },
}

export function Segmented<V extends string>({
  options,
  value,
  onChange,
  size = 'md',
  label,
  full = false,
  ref,
}: {
  options: Option<V>[]
  value: V
  onChange: (v: V) => void
  size?: 'sm' | 'md'
  label: string
  /** Stretch to the container, items share the width. */
  full?: boolean
  ref?: Ref<HTMLDivElement>
}) {
  const id = useId()
  const reduce = useReducedMotion()
  const { refs, onKeyDown } = useRoving(options, value, onChange)
  return (
    <div ref={ref} role="radiogroup" aria-label={label} onKeyDown={onKeyDown} className={`f-ui f-seg ${SEG[size].box} ${full ? 'flex w-full' : ''}`}>
      {options.map((o, i) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            disabled={o.disabled}
            onClick={() => {
              if (!on) tap()
              onChange(o.value)
            }}
            className={`f-seg-item ${SEG[size].item} ${full ? 'flex-1' : ''} disabled:opacity-40`}
          >
            {on && <motion.span layoutId={`${id}-thumb`} className="f-seg-thumb" transition={reduce ? { duration: 0 } : spring.snappy} />}
            <span className="relative inline-flex items-center gap-[inherit]">
              {o.icon}
              {o.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function Tabs<V extends string>({ options, value, onChange, label, ref }: { options: Option<V>[]; value: V; onChange: (v: V) => void; label: string; ref?: Ref<HTMLDivElement> }) {
  const id = useId()
  const reduce = useReducedMotion()
  const { refs, onKeyDown } = useRoving(options, value, onChange)
  return (
    <div ref={ref} role="tablist" aria-label={label} onKeyDown={onKeyDown} className="f-ui f-tabs">
      {options.map((o, i) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            disabled={o.disabled}
            onClick={() => onChange(o.value)}
            className="f-tab disabled:opacity-40"
          >
            {o.icon}
            {o.label}
            {o.count !== undefined && <span className="f-count">{o.count}</span>}
            {on && <motion.span layoutId={`${id}-bar`} className="f-tab-bar" transition={reduce ? { duration: 0 } : spring.snappy} />}
          </button>
        )
      })}
    </div>
  )
}
