'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { COUNTS } from '@/catalog/counts'
import { BUILDER, REPO_URL, sinceLabel } from '@/catalog/facts'
import { FREE_BLOCKS, PLANS, PRO_BLOCK_COUNT } from '@/catalog/pro'
import { TEMPLATES } from '@/catalog/templates'
import { ArrowRight } from '@/lab/icons'
import { useTheme } from '@/lab/lib/hooks'
import { DitherIcon, DitherWord } from '../Dither'
import { useOwned } from '../Owned'
import { priceWith, usePromo } from '../Promo'

const FREE = COUNTS.free
/* The lowest Studio package, as /studio sells it (PACKAGES in src/site/studio/Studio.tsx). Change both together. */
export const STUDIO_FROM = '$2,099'

type Row = { text: string; sub?: string }

const FREE_ROWS: Row[] = [
  { text: `${FREE} components, MIT licence` },
  {
    text: `${FREE_BLOCKS.length} website blocks`,
    sub: 'FAQ, testimonials, sign in and more',
  },
  { text: 'Installs with the shadcn CLI' },
  { text: 'Takes your theme, light and dark' },
]

const PRO_ROWS: Row[] = [
  { text: 'Everything in Free' },
  {
    text: `${PRO_BLOCK_COUNT} whole screens, every state`,
    sub: 'Inbox, runs, workflows, evals, settings',
  },
  { text: `All ${COUNTS.components} components and charts` },
  {
    text: `${TEMPLATES.length} templates`,
    sub: 'An AI workspace app and a landing page',
  },
  { text: 'Set up by your coding agent', sub: 'Claude Code, Cursor and Codex' },
  { text: 'Unlimited projects, client work too' },
  { text: 'Every update, for life' },
]

const STUDIO_ROWS: Row[] = [
  { text: 'A landing page, product UI, or both' },
  { text: 'Designed with you, built in your codebase' },
  { text: 'Loading, empty and error states done' },
  { text: 'A fixed price, 50% to start' },
  { text: 'Two or three revision rounds' },
]

type Plan = {
  id: string
  name: string
  chip?: string
  price: ReactNode
  before?: string
  after: string
  line: string
  rows: Row[]
  /** The ink the price is printed in, as dither. */
  ink: string
  action: ReactNode
  /** Quiet terms under the button: what the buyer would otherwise only learn at checkout or in the FAQ. */
  note?: ReactNode
}

/* Tax, fit, licence and the no-refund rule, said once beside Get Pro, with the way to check fit first. */
const PRO_NOTE = (
  <>
    Plus local tax where it applies. React and Tailwind CSS v4. One licence per person. All sales are final, so{' '}
    <Link href="/pro#everything" data-cta="cards-try-first" className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:text-ink hover:decoration-ink">
      try every piece live first
    </Link>
    .
  </>
)

export function PricingCards({ cta = 'cards', studio = false }: { cta?: string; studio?: boolean }) {
  const plan = PLANS[0]
  const promo = usePromo()
  const owned = useOwned()
  const price = priceWith(promo, plan.price)
  const struck = promo && price < plan.price ? plan.price : undefined

  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      after: 'forever',
      line: 'For trying Detent and adding a few pieces to your app.',
      rows: FREE_ROWS,
      ink: 'var(--ink)',
      action: <Action href="/components">Browse free components</Action>,
    },
    {
      id: 'pro',
      name: 'Pro',
      chip: promo?.name ?? 'Recommended',
      price: (
        <>
          {struck !== undefined && <s className="mr-3 text-[0.42em] text-ink-3 decoration-[0.06em]">${struck}</s>}
          {/* Plain text: Safari won't paint transformed (rolling) digits through the dither's background-clip: text. */}
          ${price}
        </>
      ),
      after: 'once',
      line: 'For shipping a whole AI product, with every screen and state designed.',
      rows: PRO_ROWS,
      ink: 'var(--accent)',
      action: owned ? (
        <Action href="/account">Your current plan</Action>
      ) : (
        <Action href={plan.href} cta={cta} solid>
          Get Pro
        </Action>
      ),
      note: owned ? undefined : PRO_NOTE,
    },
    {
      id: 'studio',
      name: 'Studio',
      price: STUDIO_FROM,
      before: 'from',
      after: 'a project',
      line: 'For founders who want it designed and built for them.',
      rows: STUDIO_ROWS,
      ink: 'var(--ink)',
      action: (
        <Action href="/studio" cta={`${cta}-studio`}>
          Work with us
        </Action>
      ),
    },
  ]
  const shown = studio ? plans : plans.slice(0, 2)

  return (
    <div className={`mx-auto grid w-full gap-2 text-left md:grid-rows-[auto_auto_auto_auto_1fr_auto] md:gap-y-0 ${studio ? 'max-w-[1360px] md:grid-cols-2 lg:grid-cols-3' : 'max-w-[960px] md:grid-cols-2'}`}>
      {shown.map((p) => (
        <Card key={p.id} p={p} studio={studio} />
      ))}
    </div>
  )
}

const BUTTON =
  'ring-focus group/go flex h-14 w-full items-center justify-between gap-3 rounded-[6px] pl-5 pr-4 text-[15px] tracking-[-0.009em] transition-[background-color,transform] duration-150 [transition-timing-function:cubic-bezier(0.2,0,0,1)] active:scale-[0.99]'
const QUIET = 'bg-[color-mix(in_srgb,var(--ink)_6%,transparent)] text-ink hover:bg-[color-mix(in_srgb,var(--ink)_9%,transparent)]'
const SOLID = 'bg-accent font-medium text-white hover:bg-[color-mix(in_oklch,var(--accent),black_8%)]'

/** A full-width plan button. Its arrow prints itself in again on hover, like the big Get Pro button. Checkout links stay plain anchors. */
function Action({ href, cta, solid = false, children }: { href: string; cta?: string; solid?: boolean; children: ReactNode }) {
  const [hot, setHot] = useState(false)
  const look = `${BUTTON} ${solid ? SOLID : QUIET}`
  const inner = (
    <>
      {children}
      <span className="transition-transform duration-150 group-hover/go:translate-x-0.5">
        <DitherIcon color={solid ? '#fff' : hot ? 'var(--accent)' : 'var(--ink)'} size={18}>
          <ArrowRight size={18} />
        </DitherIcon>
      </span>
    </>
  )
  const on = {
    onPointerEnter: () => setHot(true),
    onPointerLeave: () => setHot(false),
    onFocus: () => setHot(true),
    onBlur: () => setHot(false),
  }
  return solid ? (
    <a href={href} data-cta={cta} className={look} {...on}>
      {inner}
    </a>
  ) : (
    <Link href={href} data-cta={cta} className={look} {...on}>
      {inner}
    </Link>
  )
}

function Card({ p, studio }: { p: Plan; studio: boolean }) {
  /* The dithered price is drawn once in the current ink, so it redraws when the theme flips. */
  const theme = useTheme()
  return (
    <div
      className={`relative flex min-w-0 flex-col overflow-hidden rounded-[8px] bg-[color-mix(in_srgb,var(--ink)_4%,transparent)] p-7 sm:p-9 lg:p-10 md:row-span-6 md:grid md:grid-rows-subgrid dark:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)] ${p.id === 'pro' ? '' : 'max-md:order-last'} ${
        studio && p.id === 'studio' ? 'md:col-span-2 md:mt-2 lg:col-span-1 lg:mt-0' : ''
      }`}
    >
      <div className="relative flex h-8 items-center gap-3">
        <p className="text-[22px] tracking-[-0.018em] text-ink">{p.name}</p>
        {p.chip && <span className="inline-flex h-6 items-center rounded-[4px] bg-[color-mix(in_srgb,var(--ink)_7%,transparent)] px-2 text-[12px] text-ink-2">{p.chip}</span>}
      </div>
      <p className="tnum relative mt-8 flex min-w-0 items-baseline gap-2.5 whitespace-nowrap">
        {p.before && <span className="text-[16px] text-ink-3">{p.before}</span>}
        <span className="text-[clamp(56px,5.4vw,80px)] leading-[0.9] tracking-[-0.045em] text-ink"><DitherWord key={theme} color={p.ink}>
            {p.price}
          </DitherWord></span>
        <span className="text-[16px] text-ink-3">{p.after}</span>
      </p>
      <p className="relative mt-5 max-w-[340px] text-[15px] leading-[1.55] text-ink-3">{p.line}</p>
      <div aria-hidden className="relative mt-8 h-px bg-[var(--line)]" />
      <ul className="relative mt-8 grid content-start gap-4">
        {p.rows.map((r) => (
          <li key={r.text} className="flex gap-3.5">
            <span aria-hidden className={`mt-[7px] size-[7px] shrink-0 rounded-[1.5px] ${p.id === 'pro' ? 'bg-accent' : 'bg-[var(--quiet)]'}`} />
            <span className="min-w-0">
              <span className="block text-[15px] leading-[1.45] tracking-[-0.009em] text-ink">{r.text}</span>
              {r.sub && <span className="mt-0.5 block text-[13px] leading-[1.5] text-ink-3">{r.sub}</span>}
            </span>
          </li>
        ))}
      </ul>
      <div className="relative mt-10">
        {p.action}
        {p.note && <p className="mt-4 text-[13px] leading-[1.55] text-ink-3">{p.note}</p>}
      </div>
    </div>
  )
}

/** Studio, as one quiet line under the two plans: the path for founders who want it built for them, without a third button beside Get Pro. */
export function StudioLine() {
  return (
    <p className="mx-auto mt-6 max-w-[960px] text-[15px] leading-[1.6] text-ink-3">
      Rather have it designed and built for you? <span className="text-ink">Studio</span> builds it in your codebase, from {STUDIO_FROM}.{' '}
      <Link href="/studio" data-cta="pro-studio-line" className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:text-ink hover:decoration-ink">
        Work with us
      </Link>
    </p>
  )
}

const LINK = 'ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors duration-150 hover:text-ink hover:decoration-ink'

/* Who stands behind it: a product with no refunds needs a maker you can check. Name, handle, how long it has
   shipped, and the two places to check it: the changelog and the source. */
export function MakerLine() {
  return (
    <p className="mx-auto mt-10 max-w-[960px] text-[15px] leading-[1.6] text-ink-3">
      {/* The face on every one of his socials, so it matches what a buyer finds when they check */}
      <img src="/media/builder/deep.jpg" alt="" width={28} height={28} className="mr-2 inline-block size-7 rounded-full object-cover align-middle shadow-[0_0_0_1px_var(--line)]" />
      <span className="text-ink">
        Built and answered by {BUILDER.name}
      </span>{' '}
      (
      <a href={BUILDER.url} target="_blank" rel="noopener noreferrer" data-cta="pro-maker-x" className={LINK}>
        {BUILDER.handle}
      </a>
      ), shipping since {sinceLabel()}.{' '}
      <Link href="/changelog" data-cta="pro-maker-changelog" className={LINK}>
        Changelog
      </Link>
      {' · '}
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer" data-cta="pro-maker-github" className={LINK}>
        Source on GitHub
      </a>
    </p>
  )
}
