'use client'

/*
 * A thin strip over the site bar for Pawl, the same maker's next product, in Pawl's own look: the pixel P, its violet,
 * and a dithered pixel edge on each side. One line on what it is and a link to its waitlist. The whole strip is one
 * link to trypawl.com (new tab). It scrolls away with the page, the bar stays sticky, and it steps aside whenever a
 * Pro sale strip is running.
 */

import { ArrowRight } from '@/lab/icons'
import { usePromo } from './Promo'

const HREF = 'https://trypawl.com/?utm_source=detentui&utm_medium=strip'
const VIOLET = '#a99dff'
const ORANGE = '#ff9f43'

/* Pawl's favicon mark: the P from its block wordmark, with the orange citation block */
function PawlMark() {
  return (
    <svg viewBox="0 0 64 64" width="16" height="16" shapeRendering="crispEdges" aria-hidden className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#1b1b20" shapeRendering="geometricPrecision" />
      <g fill={VIOLET}>
        <rect x="12" y="16" width="24" height="8" />
        <rect x="12" y="24" width="8" height="24" />
        <rect x="28" y="24" width="8" height="8" />
        <rect x="20" y="32" width="16" height="8" />
      </g>
      <rect x="44" y="40" width="8" height="8" fill={ORANGE} />
    </svg>
  )
}

/* Pawl's dither: violet pixels on a 4×4 Bayer grid, thinning out from the strip's edge */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const COLS = 40
const ROWS = 10
const DOTS = Array.from({ length: COLS * ROWS }, (_, i) => [i % COLS, Math.floor(i / COLS)] as const).filter(
  ([x, y]) => (1 - x / COLS) ** 2.2 * 0.75 * 16 > BAYER[(y % 4) * 4 + (x % 4)],
)
function Dither({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${COLS} ${ROWS}`}
      preserveAspectRatio="xMinYMid slice"
      shapeRendering="crispEdges"
      className={`pointer-events-none absolute inset-y-0 hidden h-full w-[96px] opacity-40 lg:block xl:w-[160px] ${side === 'left' ? 'left-0' : 'right-0 -scale-x-100'}`}
    >
      {DOTS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={VIOLET} />
      ))}
    </svg>
  )
}

export function PawlStrip() {
  if (usePromo()) return null
  return (
    <a
      href={HREF}
      target="_blank"
      rel="noopener"
      data-cta="pawl-strip"
      className="group/pawl relative flex h-10 items-center justify-center overflow-hidden bg-[#0b0b0d] px-4 text-[13px] text-white/55 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
    >
      <Dither side="left" />
      <Dither side="right" />

      <span className="relative flex min-w-0 items-center gap-3 sm:gap-4">
        <span className="flex shrink-0 items-center gap-2">
          <PawlMark />
          <b className="font-medium text-white">Pawl</b>
          <span className="rounded-[4px] bg-white/[0.07] px-1.5 py-px text-[11px] text-white/60 shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)]">New</span>
        </span>
        <span className="hidden h-4 w-px shrink-0 bg-white/10 sm:block" />
        <span className="truncate">
          <span className="md:hidden">Support that cites every sentence</span>
          <span className="hidden md:inline">The open-source support agent that cites every sentence, from the maker of Detent</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 text-white transition-opacity duration-150 group-hover/pawl:opacity-80">
          <span className="hidden sm:inline">Join the waitlist</span>
          <ArrowRight size={12} className="transition-transform duration-200 group-hover/pawl:translate-x-0.5" />
        </span>
      </span>

      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.06]" />
    </a>
  )
}
