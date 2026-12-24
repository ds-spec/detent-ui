'use client'

import { useRef } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { block } from '@/catalog/blocks'
import { allTemplates } from '@/catalog/counts'
import { entry } from '@/catalog/meta'
import { PLANS } from '@/catalog/pro'
import { STACK } from '@/catalog/stack'
import { TEMPLATES } from '@/catalog/templates'
import { InPlay } from '@/lab/blocks/kit/director'
import { ArrowRight, ArrowUpRight } from '@/lab/icons'
import { Piece } from '@/site/home/long/Home'
import { BlockPiece, TemplatePiece } from '@/site/library/Library'
import { useNear } from '@/site/near'
import { PriceNow } from '@/site/Promo'
import { wellOf } from '@/site/wells'
import type { Tone } from '@/site/home/lights'
import { HARBOR } from './Product'

const PRICE = PLANS[0].price

type Show = { key: string; kind: string; name: string; text: string; href: string; tone: Tone; view: () => ReactNode }

/* The two app templates first (Detent, then Ivo), Harbor's screens, then the landing page template: each one a row
   with its story on one side and the thing itself, playing, on the other. */
const template = (t: (typeof TEMPLATES)[number]): Show => ({ key: t.id, kind: 'Template', name: `${t.name} template`, text: t.pitch, href: `/templates/${t.id}`, tone: 'amber', view: () => <TemplatePiece id={t.id} /> })
const SHOWS = (): Show[] => [
  ...TEMPLATES.filter((t) => t.form === 'app').map(template),
  ...HARBOR.map((h): Show => {
    const id = h.href.split('/').pop()!
    const b = h.href.startsWith('/blocks/') ? block(id) : undefined
    return {
      key: h.href,
      kind: b ? 'Pro screen' : 'Pro component',
      name: h.name,
      text: b?.line ?? entry(id)?.line ?? h.line,
      href: h.href,
      tone: b ? 'blue' : 'violet',
      view: () => (b ? <BlockPiece id={id} /> : <Piece id={id} max={1} />),
    }
  }),
  ...TEMPLATES.filter((t) => t.form !== 'app').map(template),
]

const STACK_LINE = STACK.filter(([k]) => k !== 'Installs with' && k !== 'Tested on').map(([k]) => k)

export function Unlock({ className = '' }: { className?: string }) {
  return (
    <section aria-labelledby="unlock-title" className={className}>
      <h2 id="unlock-title" className="text-center text-[clamp(28px,3vw,40px)] font-normal leading-[1.06] tracking-[-0.045em] text-ink">
        What you unlock the second you pay.
        <span className="block text-quiet">Every screen, {allTemplates()}, and every new drop.</span>
      </h2>
      <div className="mt-14 flex flex-col gap-20 sm:mt-20 sm:gap-28">
        {SHOWS().map((s, i) => (
          <Row key={s.key} show={s} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function Row({ show, flip }: { show: Show; flip: boolean }) {
  return (
    <article className={`grid items-center gap-x-14 gap-y-8 ${flip ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)]' : 'lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)]'}`}>
      <div className={flip ? 'lg:order-2' : ''}>
        <p className="text-[13px] text-ink-3">{show.kind}</p>
        <h3 className="mt-2 text-[clamp(26px,2.6vw,36px)] font-normal leading-[1.08] tracking-[-0.04em] text-ink">{show.name}</h3>
        <p className="mt-4 max-w-[460px] text-[15px] leading-[1.6] text-ink-3">{show.text}</p>
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <a href={PLANS[0].href} data-cta="pro-showcase" className="ring-focus inline-flex h-9 items-center gap-1.5 rounded-[6px] bg-ink px-3.5 text-[14px] font-medium text-surface transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.97]">
            Get Pro · <PriceNow value={PRICE} /> once
            <ArrowRight size={13} />
          </a>
          <Link href={show.href} data-cta="pro-showcase-live" className="ring-focus inline-flex h-9 items-center gap-1.5 rounded-[6px] bg-[var(--surface)] px-3.5 text-[14px] font-medium text-ink shadow-[0_0_0_1px_var(--line)] transition-[box-shadow,transform] duration-150 hover:shadow-[0_0_0_1px_var(--line-strong)] active:scale-[0.97]">
            Live preview
            <ArrowUpRight size={13} />
          </Link>
        </div>
        <p className="mt-6 text-[12px] text-ink-3">{STACK_LINE.join(' · ')} · shadcn</p>
      </div>
      <div className={flip ? 'lg:order-1' : ''}>
        <Preview show={show} />
      </div>
    </article>
  )
}

/* The live piece mounts only as it comes near, so eight screens never play at once. */
function Preview({ show }: { show: Show }) {
  const box = useRef<HTMLDivElement>(null)
  const near = useNear(box, '400px 0px', '800px 0px')
  return (
    <div ref={box} className="group relative rounded-[12px] bg-[var(--mount)] p-1 shadow-[0_0_0_1px_var(--line)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_var(--line-strong),0_16px_40px_-20px_rgb(0_0_0/0.22)]">
      <div aria-hidden inert className="pointer-events-none relative isolate aspect-[16/10] overflow-clip rounded-[8px] shadow-[0_0_0_1px_var(--line)]" style={{ background: wellOf(show.tone) }}>
        {near ? (
          <InPlay.Provider value>{show.view()}</InPlay.Provider>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-[13px] text-ink-3">{show.name}</span>
        )}
      </div>
      <Link href={show.href} aria-label={`${show.name}, live preview`} className="ring-focus absolute inset-0 z-10 rounded-[12px]" />
    </div>
  )
}
