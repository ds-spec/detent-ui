'use client'

import { isNew } from '@/catalog/fresh'
import { DitherWord } from './Dither'

/** The New tag: the word printed in blue dots, like the headline's "expensive", on a faint blue chip. Given an
    href, it shows only while that page is in its first two weeks (see fresh.ts). */
export function NewTag({ href, className = '' }: { href?: string; className?: string }) {
  if (href && !isNew(href)) return null
  return (
    <span className={`inline-flex shrink-0 rounded-[4px] bg-[color-mix(in_oklch,var(--accent)_12%,transparent)] px-1.5 text-[11px] font-semibold leading-[17px] tracking-[0.01em] ${className}`}>
      <DitherWord color="var(--accent)" cell={1}>
        New
      </DitherWord>
    </span>
  )
}
