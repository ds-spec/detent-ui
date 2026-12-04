'use client'

import { useId, useState } from 'react'
import type { ReactNode, Ref } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ease, spring } from '@/lab/lib/motion'
import { tap } from '@/lab/lib/feel'

/**
 * Switch and Checkbox on the tokens locked Dec 4.
 * A switch takes effect the moment it flips. A checkbox is a choice that waits for Save.
 * On is ink, not blue: colour stays for status and selection.
 */

const TRACK = {
  sm: { w: 26, h: 16, knob: 12 },
  md: { w: 32, h: 20, knob: 16 },
}

export type ToggleForce = 'hover' | 'focus' | 'pressed'

const offTrack = 'bg-[color-mix(in_oklch,var(--ink)_14%,transparent)] dark:bg-[color-mix(in_oklch,var(--ink)_20%,transparent)]'

export function Switch({
  checked,
  onChange,
  size = 'md',
  disabled,
  force,
  label,
  ref,
  ...aria
}: {
  checked: boolean
  onChange?: (next: boolean) => void
  size?: 'sm' | 'md'
  disabled?: boolean
  force?: ToggleForce
  /** Used as aria-label when the switch has no visible label. */
  label?: string
  ref?: Ref<HTMLButtonElement>
  'aria-labelledby'?: string
  'aria-describedby'?: string
  id?: string
}) {
  const t = TRACK[size]
  const [held, setHeld] = useState(false)
  const reduce = useReducedMotion()
  const pressed = held || force === 'pressed'
  const knobW = t.knob + (pressed ? 4 : 0)
  const travel = t.w - 4 - knobW
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={aria['aria-labelledby'] ? undefined : label}
      {...aria}
      disabled={disabled}
      data-force={force}
      onClick={() => {
        tap()
        onChange?.(!checked)
      }}
      onPointerDown={() => setHeld(true)}
      onPointerUp={() => setHeld(false)}
      onPointerLeave={() => setHeld(false)}
      className={`relative shrink-0 rounded-full outline-none transition-colors duration-200 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] data-[force=focus]:outline-solid data-[force=focus]:outline-2 data-[force=focus]:outline-offset-2 data-[force=focus]:outline-[var(--accent)] disabled:opacity-40 ${checked ? 'bg-ink' : offTrack}`}
      style={{ width: t.w, height: t.h }}
    >
      <motion.span
        className="absolute top-[2px] left-[2px] block rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.2),0_0_0_0.5px_rgb(0_0_0/0.06)] dark:bg-[#f5f5f7]"
        style={{ height: t.knob }}
        initial={false}
        animate={{ x: checked ? travel : 0, width: knobW }}
        transition={reduce ? { duration: 0 } : spring.snappy}
      />
    </button>
  )
}

export function Checkbox({
  checked,
  onChange,
  indeterminate = false,
  disabled,
  invalid,
  force,
  label,
  description,
  ref,
}: {
  checked: boolean
  onChange?: (next: boolean) => void
  /** Some of a group is checked. Pressing it checks all. */
  indeterminate?: boolean
  disabled?: boolean
  invalid?: boolean
  force?: ToggleForce
  label?: ReactNode
  description?: ReactNode
  ref?: Ref<HTMLButtonElement>
}) {
  const id = useId()
  const reduce = useReducedMotion()
  const on = checked || indeterminate
  const box = (
    <button
      ref={ref}
      id={id}
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      aria-invalid={invalid || undefined}
      aria-describedby={description ? `${id}-d` : undefined}
      disabled={disabled}
      data-force={force}
      onClick={() => {
        tap()
        onChange?.(indeterminate ? true : !checked)
      }}
      className={[
        'relative grid size-4 shrink-0 place-items-center rounded-[4px] outline-none transition-[background-color,box-shadow] duration-150',
        // A 36px hit area under touch, without changing the drawn box.
        'before:absolute before:-inset-2.5 pointer-coarse:before:-inset-[10px]',
        'focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
        'data-[force=focus]:outline-solid data-[force=focus]:outline-2 data-[force=focus]:outline-offset-2 data-[force=focus]:outline-[var(--accent)]',
        'disabled:opacity-40',
        on
          ? 'bg-ink text-bg shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_0_0_0.5px_rgb(0_0_0/0.4)] dark:shadow-none'
          : invalid
            ? 'bg-surface shadow-[0_0_0_1px_var(--danger)]'
            : 'bg-surface shadow-[inset_0_1px_1px_rgb(0_0_0/0.04),0_0_0_0.5px_rgb(0_0_0/0.28)] hover:shadow-[inset_0_1px_1px_rgb(0_0_0/0.04),0_0_0_0.5px_rgb(0_0_0/0.45)] data-[force=hover]:shadow-[inset_0_1px_1px_rgb(0_0_0/0.04),0_0_0_0.5px_rgb(0_0_0/0.45)] dark:bg-[color-mix(in_oklch,var(--surface-2)_60%,var(--bg))] dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.24)] dark:hover:shadow-[0_0_0_0.5px_rgb(255_255_255/0.4)]',
      ].join(' ')}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
        {indeterminate ? (
          <motion.path d="M3 6h6" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" initial={false} animate={{ pathLength: 1, opacity: 1 }} />
        ) : (
          <motion.path
            d="M2.75 6.25 5 8.5l4.25-5"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.2, ease: ease.out }}
          />
        )}
      </svg>
    </button>
  )
  if (!label) return box
  return (
    <div className="f-ui flex items-start gap-2.5">
      <span className="flex h-[18px] items-center">{box}</span>
      <span className="min-w-0">
        <label htmlFor={id} className={`block cursor-pointer text-[13px] leading-[18px] tracking-[-0.006em] text-ink ${disabled ? 'opacity-40' : ''}`}>
          {label}
        </label>
        {description && (
          <span id={`${id}-d`} className="mt-0.5 block text-[12px] leading-4 text-ink-3">
            {description}
          </span>
        )}
      </span>
    </div>
  )
}

/** A switch row: label and description on the left, the switch on the right edge. */
export function SwitchRow({ label, description, checked, onChange, disabled }: { label: string; description?: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  const id = useId()
  return (
    <div className="f-ui flex items-center justify-between gap-6">
      <span className="min-w-0">
        <span id={`${id}-l`} className="block text-[13px] leading-[18px] tracking-[-0.006em] text-ink">
          {label}
        </span>
        {description && (
          <span id={`${id}-d`} className="mt-0.5 block text-[12px] leading-4 text-ink-3">
            {description}
          </span>
        )}
      </span>
      <Switch checked={checked} onChange={onChange} disabled={disabled} aria-labelledby={`${id}-l`} aria-describedby={description ? `${id}-d` : undefined} />
    </div>
  )
}
