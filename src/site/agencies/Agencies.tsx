'use client'

import Link from 'next/link'
import { BLOCKS } from '@/catalog/blocks'
import { ENTRIES } from '@/catalog/meta'
import { roughly } from '@/catalog/counts'
import { TEAMS } from '@/catalog/pro'
import { TEMPLATES } from '@/catalog/templates'
import { Charts, Doors, Own, Tile } from '@/site/home/long/Home'
import { H2, Leaf, PILL_DARK, PILL_SOFT, SECTION, WRAP } from '@/site/home/long/parts'
import { TemplatePiece } from '@/site/library/Library'
import { Pricing } from '@/site/pro/Pricing'
import { AGENCY_QA } from './qa'

/* Agencies buy Team (owner, Dec 23): every price on this page is a Team price. */
const FROM = TEAMS[0]
const SIZES = `${TEAMS.slice(0, -1).map((t) => t.seats).join(', ')} or ${TEAMS[TEAMS.length - 1].seats}`

/* The licence questions an agency checks before buying, answered in one table. ChatGPT compares kits on exactly these
   columns (unlimited projects, unlimited clients, one-time, seats), so the answers sit in the HTML as plain rows. */
const TERMS_ROWS: [string, string, boolean][] = [
  ['Unlimited projects', 'Yes, yours and your clients’', true],
  ['Unlimited clients', 'Yes, paid client work included', true],
  ['Payment', 'One time, no subscription', true],
  ['Team seats', TEAMS.map((t) => `${t.seats} people for $${t.price}`).join(' · '), true],
  ['Move a seat to someone else', 'Yes, any time', true],
  ['Hand the finished project to the client', 'Yes, the licence goes with the project', true],
  ['Source in the client’s repo', 'Yes, as files they own and can change', true],
  ['Updates', 'Every update and new piece, for life', true],
  ['Resell the components as a kit or template', 'No', false],
]


export function Agencies() {
  const app = TEMPLATES.find((t) => t.form === 'app')
  return (
    <div className="pb-3" style={{ background: 'var(--ground)' }}>
      <Leaf>
        <section className="flex flex-col items-center px-5 pb-16 pt-16 text-center sm:pb-20 sm:pt-24">
          <span className="rise text-[13px] text-ink-3">Detent for agencies</span>
          <h1 className="focus-in mt-5 max-w-[900px] text-balance text-[clamp(36px,5vw,70px)] font-normal leading-[1.02] tracking-[-0.055em] text-ink">
            React UI kit for agencies building AI apps.{' '}
            <span className="block text-quiet">Clients think it cost $20k.</span>
          </h1>
          <p className="rise mt-6 max-w-[600px] text-[16px] leading-[1.6] text-ink-3" style={{ animationDelay: '120ms' }}>
            Detent is an AI workspace template, {roughly(BLOCKS.length)} whole screens and {roughly(ENTRIES.length)} React components for shadcn, free and Pro together. A Team licence covers {SIZES} people and unlimited projects for unlimited clients, from ${FROM.price} once, and every piece takes each client’s theme.
          </p>
          <div className="rise mt-8 flex flex-wrap items-center justify-center gap-2" style={{ animationDelay: '180ms' }}>
            <a href="#licence" data-cta="agencies-hero" className={PILL_DARK}>
              Get Team · from ${FROM.price} once
            </a>
            <a href="#rebrand" className={PILL_SOFT}>
              See it re-brand
            </a>
          </div>
          <p className="rise mt-3 text-[13px] text-ink-3" style={{ animationDelay: '220ms' }}>
            Team from ${FROM.price} once · lifetime updates · all sales final. Try every Pro screen live first.
          </p>
        </section>
      </Leaf>

      {app && (
        <div className="mt-3">
          <Leaf>
            <section className={SECTION}>
              <h2 className={H2}>
                Start every client build
                <span className="block text-quiet">from a finished AI app.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[540px] px-5 text-center text-[16px] leading-[1.6] text-ink-3">{app.pitch} Swap in the client’s name, data and colours.</p>
              <div className={`${WRAP} !max-w-[1120px] mt-10`}>
                <Tile wide it={{ id: app.id, name: `${app.name} · AI workspace template`, line: app.line, pro: true, href: `/templates/${app.id}`, tone: 'violet', piece: (r) => <TemplatePiece id={app.id} onReady={r} /> }} />
              </div>
            </section>
          </Leaf>
        </div>
      )}

      <div id="rebrand" className="mt-3 scroll-mt-16">
        <Leaf>
          <Own />
        </Leaf>
      </div>

      <div className="mt-3">
        <Leaf>
          <Charts />
        </Leaf>
      </div>

      <div className="mt-3">
        <Leaf>
          <Doors agency="#licence" />
        </Leaf>
      </div>

      <div className="mt-3">
        <Leaf>
          <section aria-labelledby="terms" className={`${SECTION} mx-auto grid max-w-[1240px] gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]`}>
            <h2 id="terms" className={`${H2} lg:!text-left`}>
              The licence.
              <span className="block text-quiet">What client work it covers.</span>
            </h2>
            <div>
              <table className="w-full border-collapse text-left text-[15px]">
                <tbody>
                  {TERMS_ROWS.map(([what, answer, ok]) => (
                    <tr key={what} className="shadow-[inset_0_1px_0_var(--line)] last:shadow-[inset_0_1px_0_var(--line),inset_0_-1px_0_var(--line)]">
                      <th scope="row" className="py-4 pr-6 align-top font-normal text-ink">{what}</th>
                      <td className={`tnum py-4 align-top ${ok ? 'text-ink-2' : 'text-ink-3'}`}>{answer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-5 text-[13px] text-ink-3">
                The full terms are on the{' '}
                <Link href="/licence" className="ring-focus rounded-[4px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors hover:text-ink">
                  licence page
                </Link>
                .
              </p>
            </div>
          </section>
        </Leaf>
      </div>
      <div className="mt-3">
        <Leaf>
          <section className={`${SECTION} mx-auto grid max-w-[1240px] gap-x-16 gap-y-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]`}>
            <h2 className={`${H2} lg:!text-left`}>
              Questions.
              <span className="block text-quiet">From agencies.</span>
            </h2>
            <div>
              {AGENCY_QA.map(([q, a]) => (
                <details key={q} className="group/q shadow-[inset_0_1px_0_var(--line)] last:shadow-[inset_0_1px_0_var(--line),inset_0_-1px_0_var(--line)]">
                  <summary className="ring-focus flex cursor-pointer list-none items-center justify-between gap-6 rounded-[6px] py-5 text-[17px] tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-ink-2 [&::-webkit-details-marker]:hidden">
                    {q}
                    <span aria-hidden className="relative size-3.5 shrink-0 text-ink-3">
                      <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 rounded-full bg-current" />
                      <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-200 group-open/q:scale-y-0" />
                    </span>
                  </summary>
                  <p className="max-w-[620px] pb-6 text-[15px] leading-[1.6] text-ink-3">{a}</p>
                </details>
              ))}
            </div>
          </section>
        </Leaf>
      </div>

      <div className="mt-3">
        <Leaf>
          <section id="licence" className={`${SECTION} flex scroll-mt-16 flex-col items-center px-5 text-center`}>
            <h2 className={H2}>
              One licence.
              <span className="block text-quiet">Every client project.</span>
            </h2>
            <div className="mt-10 w-full">
              <Pricing cta="agencies-cards" teamOnly />
            </div>
            <Link href="/templates" className="ring-focus mt-5 rounded-[4px] text-[13px] text-ink-2 underline decoration-[var(--line-strong)] underline-offset-[3px] transition-colors hover:text-ink">
              Try every Pro screen live first
            </Link>
          </section>
        </Leaf>
      </div>
    </div>
  )
}
