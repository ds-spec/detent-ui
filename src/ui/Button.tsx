'use client'

import type { ComponentProps, ReactNode, Ref } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ease, press } from '@/lab/lib/motion'
import { tap } from '@/lab/lib/feel'
import { Spinner } from '@/lab/ui/Spinner'

/**
 * The Button primitive on the tokens locked Dec 4: 28 / 32 / 36 tall, 6px radius, Inter at 12 / 13 / 14.
 * Styles live in app/primitives.css.
 */

import { LEAD, SIZE, SPEC, SQUARE, TRAIL } from './look'
import type { Size, Variant } from './look'

export type { Size, Variant } from './look'
export { SPEC, buttonLook } from './look'
export type Force = 'hover' | 'pressed' | 'focus'

export function Button({
  variant = 'secondary',
  size = 'md',
  lead,
  trail,
  icon,
  hint,
  loading = false,
  done,
  force,
  children,
  className = '',
  onPointerDown,
  ref,
  ...rest
}: Omit<ComponentProps<typeof motion.button>, 'children'> & {
  variant?: Variant
  size?: Size
  /** Icon before the label. */
  lead?: ReactNode
  /** Icon after the label. */
  trail?: ReactNode
  /** Icon-only button. Needs an aria-label. */
  icon?: ReactNode
  /** Keyboard shortcut shown at the end, in the quiet tone. */
  hint?: string
  loading?: boolean
  /** Shown in place of the label after the action lands, e.g. "Saved". */
  done?: ReactNode
  /** Pins a state for documentation. */
  force?: Force
  children?: ReactNode
  ref?: Ref<HTMLButtonElement>
}) {
  const hidden = loading || !!done
  const still = rest.disabled || loading
  const pad = icon ? SQUARE[size] : `${SIZE[size]} ${lead ? LEAD[size] : ''} ${trail || hint ? TRAIL[size] : ''}`
  return (
    <motion.button
      ref={ref}
      type="button"
      data-variant={variant}
      data-force={force}
      whileTap={still ? undefined : press}
      animate={force === 'pressed' ? press : undefined}
      aria-busy={loading || undefined}
      onPointerDown={(e) => {
        if (!still) tap()
        onPointerDown?.(e)
      }}
      className={`f-btn ${pad} ${className}`}
      {...rest}
    >
      <motion.span
        className="inline-flex items-center gap-[inherit]"
        initial={false}
        animate={{ opacity: hidden ? 0 : 1, y: done && !loading ? -6 : 0 }}
        transition={{ duration: 0.16, ease: ease.out }}
      >
        {icon ?? (
          <>
            {lead && <span className="-my-1 inline-flex shrink-0 opacity-80">{lead}</span>}
            {children}
            {trail && <span className="-my-1 inline-flex shrink-0 opacity-80">{trail}</span>}
            {hint && (
              <kbd className="ml-0.5 font-[inherit] font-normal tracking-normal opacity-55 pointer-coarse:hidden">{hint}</kbd>
            )}
          </>
        )}
      </motion.span>
      <AnimatePresence>
        {loading && (
          <motion.span
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: ease.out }}
          >
            <Spinner size={SPEC[size].icon} />
          </motion.span>
        )}
        {done && !loading && (
          <motion.span
            key="done"
            className="absolute inset-0 flex items-center justify-center gap-[inherit]"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: ease.out }}
          >
            {done}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
