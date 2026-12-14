'use client'

import { useId } from 'react'
import type { ComponentProps, ReactNode, Ref } from 'react'
import type { Size } from './Button'

/**
 * Input, Textarea and Field on the tokens locked Dec 4.
 * Inputs share the Button heights (28 / 32 / 36) so a field and its button always line up.
 * Styles live in app/primitives.css.
 */

export type FieldForce = 'hover' | 'focus'

const BOX: Record<Size, string> = {
  sm: 'h-7 pointer-coarse:h-9 gap-1.5 px-2.5 f-type-12r',
  md: 'h-8 pointer-coarse:h-9 gap-2 px-3 f-type-13r',
  lg: 'h-9 pointer-coarse:h-10 gap-2 px-3.5 f-type-14r',
}

type Shared = {
  size?: Size
  invalid?: boolean
  force?: FieldForce
  className?: string
  ref?: Ref<HTMLDivElement>
}

export function Input({
  size = 'md',
  lead,
  trail,
  invalid,
  force,
  className = '',
  disabled,
  readOnly,
  ref,
  ...rest
}: Shared &
  Omit<ComponentProps<'input'>, 'size' | 'ref'> & {
    /** An icon or a fixed prefix such as “https://”. */
    lead?: ReactNode
    /** A unit, a shortcut or a clear button. */
    trail?: ReactNode
  }) {
  return (
    <div
      ref={ref}
      className={`f-field ${BOX[size]} ${className}`}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      data-force={force}
    >
      {lead && <span className="f-affix -ml-0.5 inline-flex items-center">{lead}</span>}
      <input aria-invalid={invalid || undefined} disabled={disabled} readOnly={readOnly} {...rest} />
      {trail && <span className="f-affix -mr-0.5 inline-flex items-center">{trail}</span>}
    </div>
  )
}

export function Textarea({
  rows = 3,
  invalid,
  force,
  className = '',
  disabled,
  readOnly,
  ref,
  ...rest
}: Omit<Shared, 'size'> & Omit<ComponentProps<'textarea'>, 'ref'>) {
  return (
    <div
      ref={ref}
      className={`f-field f-type-13r items-start px-3 py-[7px] ${className}`}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      data-force={force}
    >
      {/* field-sizing grows the box with its text; rows is the floor. */}
      <textarea rows={rows} aria-invalid={invalid || undefined} disabled={disabled} readOnly={readOnly} className="[field-sizing:content] min-h-[3lh] max-h-60" {...rest} />
    </div>
  )
}

/** Label above, the control, then one line of help or the error in its place. */
export function Field({
  label,
  help,
  error,
  optional,
  count,
  children,
}: {
  label: string
  help?: ReactNode
  error?: ReactNode
  optional?: boolean
  /** [used, max] for a quiet counter on the label line. */
  count?: [number, number]
  children: (props: { id: string; 'aria-describedby'?: string; invalid: boolean }) => ReactNode
}) {
  const id = useId()
  const note = error ?? help
  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3 font-[family-name:var(--font-inter)] [font-feature-settings:'cv11','ss03']">
        <label htmlFor={id} className="text-[12px] leading-4 font-medium text-ink">
          {label}
          {optional && <span className="ml-1.5 font-normal text-ink-3">Optional</span>}
        </label>
        {count && <span className={`font-mono text-[11px] tabular-nums ${count[0] > count[1] ? 'text-danger' : 'text-ink-3'}`}>{count[0]}/{count[1]}</span>}
      </div>
      {children({ id, 'aria-describedby': note ? `${id}-note` : undefined, invalid: !!error })}
      {note && (
        <p id={`${id}-note`} className={`font-[family-name:var(--font-inter)] text-[12px] leading-4 ${error ? 'text-danger' : 'text-ink-3'}`}>
          {note}
        </p>
      )}
    </div>
  )
}
