'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { block } from '@/catalog/blocks'
import { entry } from '@/catalog/meta'
import { PLANS, PRO_BLOCK_COUNT, PRO_COMPONENTS, isProBlock, isProComponent } from '@/catalog/pro'
import { TEMPLATE_COUNT, TEMPLATES } from '@/catalog/templates'
import { ArrowRight, ArrowUpRight } from '@/lab/icons'
import { ForPlan } from './Owned'
import { BuyTerms, Price, PriceNow, SaleClock } from './Promo'
import { buttonLook } from '@/ui/look'

const PICKS = ['glyph', 'region', 'threads', 'find', 'funnel', 'forecast']
const BLOCK_PICKS = ['onboarding', 'support-inbox', 'task-to-merge', 'agent-chat', 'evals', 'calendar']

/* On a piece page it pitches from that piece. A guide passes its own title and line, the Pro pieces it talks about, and a cta name. */
export function ProPitch({
  id = '',
  shelf = 'components',
  near = false,
  title,
  line,
  picks,
  cta = 'piece-pitch',
  className,
}: {
  id?: string
  shelf?: 'components' | 'blocks'
  near?: boolean
  title?: ReactNode
  line?: ReactNode
  picks?: string[]
  cta?: string
  className?: string
}) {
  const blocks = shelf === 'blocks'
  const pro = blocks ? isProBlock(id) : isProComponent(id)
  const name = (blocks ? block(id)?.name : entry(id)?.name) ?? id
  const others = picks
    ? picks.filter((p) => (blocks ? isProBlock(p) : PRO_COMPONENTS.includes(p)))
    : blocks
      ? BLOCK_PICKS.filter((p) => p !== id && isProBlock(p)).slice(0, 4)
      : PICKS.filter((p) => p !== id && PRO_COMPONENTS.includes(p)).slice(0, 4)
  const plan = PLANS[0]
  const app = TEMPLATES.find((t) => t.form === 'app')
  return (
    <ForPlan
      none={
        <section aria-labelledby="pro-pitch" className={`overflow-hidden rounded-[12px] bg-surface shadow-[var(--card-edge)] ${className ?? (near ? 'mt-3 sm:mt-5' : blocks ? 'mt-6 sm:mt-8' : 'mt-12 sm:mt-16')}`}>
          <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 id="pro-pitch" className="text-[clamp(24px,2.4vw,32px)] font-normal leading-[1.1] tracking-[-0.035em] text-ink">
                {title ?? (pro ? (
                  <>
                    This code is yours with Pro. <span className="text-quiet">{name} and everything else.</span>
                  </>
                ) : (
                  <>
                    Like this one? <span className="text-quiet">Pro has the whole app.</span>
                  </>
                ))}
              </h2>
              <p className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-ink-3">
                {line ?? (
                  <>
                    Plus the full {app?.name ?? 'Detent'} workspace template, {PRO_BLOCK_COUNT} whole screens and {PRO_COMPONENTS.length} Pro components. The source lands in your project, yours to change, in unlimited projects.
                  </>
                )}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {others.map((o) => (
                  <li key={o}>
                    <Link href={`/${shelf}/${o}`} className="ring-focus group/chip flex h-8 items-center gap-1 rounded-full bg-surface-2 pl-3 pr-2.5 text-[13px] text-ink-2 transition-colors duration-150 hover:text-ink">
                      {(blocks ? block(o)?.name : entry(o)?.name) ?? o}
                      <ArrowUpRight size={11} className="text-ink-3 transition-transform duration-150 group-hover/chip:-translate-y-px group-hover/chip:translate-x-px" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <SaleClock />
              <p className="flex items-baseline gap-1.5">
                <span className="tnum text-[40px] leading-none tracking-[-0.045em] text-ink">
                  <Price value={plan.price} />
                </span>
                <span className="text-[14px] text-ink-3">once</span>
              </p>
              <a href={plan.href} data-cta={cta} {...buttonLook({ variant: 'primary', size: 'lg', trail: true, extra: 'group/buy mt-2' })}>
                Get Pro · <PriceNow value={plan.price} /> once
                <ArrowRight size={14} className="transition-transform duration-150 group-hover/buy:translate-x-0.5" />
              </a>
              <BuyTerms className="max-w-[260px] lg:text-right" />
            </div>
          </div>
        </section>
      }
    />
  )
}

/* Under a free piece's stage: one quiet line, so the first screen says Pro exists before the reader leaves. */
export function ProNote() {
  return (
    <ForPlan
      none={
        <p className="mt-3 px-1 text-[14px] leading-[1.6] text-ink-3 sm:mt-4">
          Free under MIT.{' '}
          <Link href="/pro" data-cta="piece-note" className="ring-focus group/note rounded-[4px] text-ink-2 transition-colors duration-150 hover:text-ink">
            Pro has {PRO_COMPONENTS.length} more components, {PRO_BLOCK_COUNT} whole screens and {TEMPLATE_COUNT}
            <ArrowRight size={12} className="ml-1 inline-block align-[-1px] transition-transform duration-150 group-hover/note:translate-x-0.5" />
          </Link>
        </p>
      }
    />
  )
}
