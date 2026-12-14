import type { Metadata } from 'next'
import Link from 'next/link'
import { DECISIONS, GROUPS, PLAN } from '@/site/foundation/data'
import { Decisions as List, PageHead, Panel, Row } from '@/site/foundation/Specimens'

export const metadata: Metadata = { title: 'Decisions' }

/* The working doc: the plan and every open question. Reachable by URL only, kept out of the nav. */
export default function Decisions() {
  const pages = GROUPS.flatMap((g) => g.pages)
  const open = pages.map((p) => ({ p, n: (DECISIONS[p.slug] ?? []).filter((d) => d.status === 'open').length })).filter((x) => x.n)
  const total = open.reduce((a, x) => a + x.n, 0)
  return (
    <>
      <PageHead title="Decisions" line="The plan, and every question still open, grouped by page." />
      <Panel title="The plan">
        {PLAN.map((s) => (
          <Row key={s.step} token={`Step ${s.step}`}>
            <p className="text-[14px] text-ink">{s.title}</p>
            <p className="mt-0.5 text-[13px] text-ink-3">{s.state}</p>
          </Row>
        ))}
      </Panel>
      <Panel title={`Open decisions (${total})`} note="You decide the concept, composition and visual direction.">
        {open.map(({ p, n }) => (
          <Link key={p.slug} href={`/foundation/${p.slug}`} className="block transition-colors duration-150 hover:bg-surface-2 [&+&]:shadow-[inset_0_1px_0_var(--line)]">
            <Row token={`${n} open`}>
              <p className="text-[14px] text-ink">{p.title}</p>
              <p className="mt-0.5 text-[13px] text-ink-3">{(DECISIONS[p.slug] ?? []).find((d) => d.status === 'open')?.q}</p>
            </Row>
          </Link>
        ))}
      </Panel>
      {pages
        .filter((p) => (DECISIONS[p.slug] ?? []).length)
        .map((p) => (
          <section key={p.slug} className="mt-12">
            <h2 className="text-[13px] text-ink-3">{p.title}</h2>
            <List slug={p.slug} />
          </section>
        ))}
    </>
  )
}
