import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { guide } from '@/catalog/guides'
import S from '@/catalog/registry-stats.json'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { StatsPanel } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'

/* Original numbers about the shadcn ecosystem, counted from the official registry index rather than quoted from
   anyone. Every figure on this page comes from src/catalog/registry-stats.json, which scripts/research-registries.mjs
   rebuilds from https://ui.shadcn.com/r/registries.json, so the page and its data never disagree. */

const PATH = '/guides/shadcn-registry-statistics'
const G = guide(PATH)
const TITLE = G.title
const DESC = G.description
const f = (n: number) => n.toLocaleString('en-US')
const pct = (n: number) => `${Math.round((n / S.total) * 100)}%`
const CHECKED = new Date(`${S.checked}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const ai = S.topics.find((t) => t.label.startsWith('AI'))!
const top = S.topics[0]
const thousand = S.buckets[S.buckets.length - 1]

const LEDE = `How many shadcn registries there are, how fast new ones arrive, how many stay up, how big they are and what they are for: ${f(S.total)} registries in the official index, counted on ${CHECKED}.`

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

/* Each line stands on its own, so it can be quoted without the page around it. */
const FINDINGS = [
  `The official shadcn registry index lists ${f(S.total)} registries as of ${CHECKED}.`,
  `${f(S.addedSince)} of them were first seen after August 2026: about ${S.addedPerMonth} new registries a month.`,
  `${f(S.healthy)} registries (${pct(S.healthy)}) pass the index’s health checks; ${S.degraded} are degraded and ${S.unavailable} are unavailable.`,
  `The median registry offers ${S.itemsMedian} items; ${thousand.count} offer 1,000 or more, and together they list ${f(S.itemsTotal)} items.`,
  `${top.label} is the most common focus, named by ${top.count} registries (${top.pct}%).`,
  `${ai.count} registries (${ai.pct}%) describe themselves as built for AI, agents or chat; ${S.agentWord} use the word “agent”.`,
  `${S.mcpWord} registries mention MCP, ${S.mitWord} say MIT, and ${S.paidWord} describe a paid tier in their own description.`,
]

const FAQ = [
  { q: 'How many shadcn registries are there?', a: `The official shadcn registry index lists ${f(S.total)} registries as of ${CHECKED}, of which ${f(S.healthy)} pass its health checks.` },
  { q: 'How many shadcn registries are for AI?', a: `${ai.count} of the ${f(S.total)} registries (${ai.pct}%) describe themselves as built for AI, agents or chat, and ${S.agentWord} use the word “agent”. Animation and motion is the only larger group, at ${top.pct}%.` },
  { q: 'How often are new shadcn registries added?', a: `About ${S.addedPerMonth} a month: ${f(S.addedSince)} registries were first seen by the index’s health checks between September and ${CHECKED}.` },
  { q: 'How big is a typical shadcn registry?', a: `The median registry offers ${S.itemsMedian} items. ${S.buckets[0].count} offer fewer than 10, and ${thousand.count} offer 1,000 or more, often icon sets.` },
  { q: 'What is a shadcn registry?', a: 'A registry is a set of components, blocks or other files that the shadcn CLI can install into a project as source code, from a URL. The official index lists registries by a short name, such as @detent, so `npx shadcn add @name/item` can find them.' },
]

const SECTIONS = [
  { id: 'findings', name: 'Key numbers' },
  { id: 'growth', name: 'Growth' },
  { id: 'health', name: 'Health' },
  { id: 'size', name: 'Size' },
  { id: 'focus', name: 'What they’re for' },
  { id: 'method', name: 'Method' },
  { id: 'faq', name: 'Questions' },
]

const articleGraph = () => ({
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: TITLE,
  description: LEDE,
  url: url(PATH),
  datePublished: G.iso,
  dateModified: G.updated?.iso ?? G.iso,
  author: { '@type': 'Person', name: 'The maker of Detent UI', url: 'https://x.com/next_gendev' },
  publisher: { '@type': 'Organization', name: NAME, url: url('/') },
})

const datasetGraph = () => ({
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: TITLE,
  description: `Counts of the ${S.total} registries in the official shadcn registry index: first-seen month, health status, item count and stated focus. ${FINDINGS[0]}`,
  url: url(PATH),
  datePublished: G.iso,
  dateModified: S.checked,
  temporalCoverage: `${S.firstMonth}/${S.checked}`,
  isBasedOn: S.source,
  creator: { '@type': 'Organization', name: NAME, url: url('/') },
  license: 'https://creativecommons.org/licenses/by/4.0/',
  variableMeasured: ['registries', 'health status', 'first observed month', 'item count', 'stated focus'],
})

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'
const Lead = ({ children }: { children: ReactNode }) => <span className="font-medium text-ink">{children}</span>

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className="mt-28 scroll-mt-28">
      <h2 id={`${id}-title`} className="text-[clamp(24px,2.2vw,30px)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      <div className="mt-2">{children}</div>
    </section>
  )
}

/* A count per row with a bar to its scale; the number is the content, the bar only shows proportion. */
function Bars({ rows, of, caption }: { rows: { label: string; count: number }[]; of: number; caption: string }) {
  const max = Math.max(...rows.map((r) => r.count))
  return (
    <figure className="mt-6">
      <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {rows.map((r) => (
          <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-2 py-3 sm:grid-cols-[200px_minmax(0,1fr)_88px]">
            <span className="text-[15px] text-ink-2">{r.label}</span>
            <span aria-hidden className="col-span-2 row-start-2 h-1.5 rounded-full bg-surface-2 sm:col-span-1 sm:row-start-auto">
              <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${Math.max(2, (r.count / max) * 100)}%` }} />
            </span>
            <span className="tnum justify-self-end text-[14px] text-ink">
              {f(r.count)}
              <span className="sr-only">, </span>
              <span className="ml-2 text-ink-3">{Math.round((r.count / of) * 100)}%</span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 text-[13.5px] text-ink-3">{caption}</figcaption>
    </figure>
  )
}

const monthName = (m: string) => new Date(`${m}-01T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function GuideShadcnRegistryStatistics() {
  return (
    <SitePage>
      <JsonLd data={crumbs([['Guides', '/guides'], [TITLE, PATH]])} />
      <JsonLd data={articleGraph()} />
      <JsonLd data={datasetGraph()} />
      <JsonLd data={faqGraph(FAQ)} />
      <div className="relative">
        <aside className="absolute inset-y-0 left-6 hidden w-[200px] 2xl:block">
          <div className="sticky top-28 pt-[560px]">
            <Rail items={SECTIONS} />
          </div>
        </aside>

        <article className="px-5 pb-40 sm:px-6">
          <header className="mx-auto max-w-[909px] pt-24 text-center sm:pt-32">
            <p className="text-[14px] text-ink-3">
              <time dateTime={G.iso} className="whitespace-nowrap">{G.date}</time>
              <span className="ml-3">{G.topic}</span>
            </p>
            <h1 className="mx-auto mt-6 max-w-[860px] text-balance text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">{TITLE}</h1>
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">{LEDE}</p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[560px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)] sm:w-[46%]">
              <StatsPanel />
            </div>
          </figure>

          <div className="mx-auto max-w-[676px]">
            <Section id="findings" title="Key numbers">
              <ol className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {FINDINGS.map((t, i) => (
                  <li key={t} className="grid grid-cols-[28px_1fr] gap-2 py-4 text-[16px] leading-[26px] text-ink-2">
                    <span className="tnum text-ink-3">{i + 1}.</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="growth" title="New registries a month">
              <p className={P}>
                <Lead>About {S.addedPerMonth} a month, steadily.</Lead> The index’s health checks began in {monthName(S.firstMonth)}, so that month counts every registry that existed then. Since then{' '}
                {f(S.addedSince)} more have appeared.
              </p>
              <Bars
                rows={S.months.map((m) => ({ label: m.month === S.firstMonth ? `${monthName(m.month)} (all earlier)` : monthName(m.month), count: m.count }))}
                of={S.total}
                caption={`Registries by the month the index first observed them. ${monthName(S.months[S.months.length - 1].month)} runs to ${CHECKED}.`}
              />
            </Section>

            <Section id="health" title="How many stay up">
              <p className={P}>
                <Lead>Most do.</Lead> The index checks each registry for reliability, correctness and whether its items install. {pct(S.healthy)} pass; the median health score is {S.healthMedian} out
                of 100. {S.hidden} registries are hidden from the index’s listing.
              </p>
              <Bars
                rows={[
                  { label: 'Healthy', count: S.healthy },
                  { label: 'Degraded', count: S.degraded },
                  { label: 'Unavailable', count: S.unavailable },
                ]}
                of={S.total}
                caption="Health status as the index reported it on the day we counted."
              />
            </Section>

            <Section id="size" title="How big they are">
              <p className={P}>
                <Lead>Small to medium, with a long tail.</Lead> The median registry offers {S.itemsMedian} items. The largest are mostly icon sets and directories of other registries, which is why the
                total, {f(S.itemsTotal)} items, says more about icons than components.
              </p>
              <Bars rows={S.buckets} of={S.withItems} caption={`Items per registry, for the ${f(S.withItems)} registries the index reports a count for.`} />
            </Section>

            <Section id="focus" title="What they’re for">
              <p className={P}>
                <Lead>Motion first, AI second.</Lead> Read from each registry’s own one-line description, {top.pct}% are about animation and motion and {ai.pct}% about AI, agents or chat. A registry can
                fall in more than one group, and one that doesn’t say what it is for falls in none.
              </p>
              <Bars rows={S.topics} of={S.total} caption="Registries whose description names each focus, of all registries in the index." />
              <p className={P}>
                If you are choosing among the AI ones, the{' '}
                <Link href="/guides/ai-agent-ui-kits" className={A}>
                  AI agent UI kits guide
                </Link>{' '}
                compares eight by price and the agent screens they cover. Detent is one of the {ai.count}, listed as @detent.
              </p>
            </Section>

            <Section id="method" title="Method">
              <ol className="mt-4 space-y-2 text-[15px] leading-[24px] text-ink-2">
                <li>
                  1. Source: the official index at{' '}
                  <a href={S.source} className={A} target="_blank" rel="noreferrer">
                    ui.shadcn.com/r/registries.json
                  </a>
                  , read on {CHECKED}.
                </li>
                <li>2. Growth uses each registry’s first-observed date from the index’s health checks, not the date the registry was made.</li>
                <li>3. Health status, health score and item count are the index’s own fields, not ours.</li>
                <li>4. Focus is matched from words in each registry’s description, so it is what registries say about themselves.</li>
                <li>5. A script in the Detent repository rebuilds every number on this page from the index; the figures are free to cite with a link here.</li>
              </ol>
            </Section>

            <Section id="faq" title="Questions">
              {FAQ.map((q) => (
                <div key={q.q} className="mt-8 first:mt-5">
                  <h3 className="text-[17px] font-medium leading-[28px] tracking-[-0.012em] text-ink">{q.q}</h3>
                  <p className={P.replace('mt-5', 'mt-1')}>{q.a}</p>
                </div>
              ))}
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
