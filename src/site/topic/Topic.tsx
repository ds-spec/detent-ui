import type { ReactNode } from 'react'
import Link from 'next/link'
import { installCommand, isProBlock, isProComponent } from '@/catalog/pro'
import { ENTRIES } from '@/catalog/meta'
import { BLOCKS } from '@/catalog/blocks'
import { countLine, topicQuestions, type Topic } from '@/catalog/topics'
import { ArrowUpRight } from '@/lab/icons'
import { PieceGrid } from '@/site/library/Library'
import { CopyCommand } from '@/site/parts'
import { SitePage } from '@/site/sheets'
import { JsonLd, crumbs, url } from '@/site/seo'

/* A topic page: one job (an agent interface, dashboard charts) and the pieces that do it, in the library's own
   look. The short answer comes first, for someone who reads one paragraph; then each moment of the job with its
   pieces running live; then how data gets in, where Detent is the wrong pick, and what to read next. */

const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

/** `code` in the copy, set in mono; everything else as written */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, i) =>
        i % 2 ? (
          <code key={i} className="rounded-[4px] bg-[color-mix(in_oklch,var(--ink)_5%,transparent)] px-1 py-px font-mono text-[0.88em] text-ink">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  )
}

function Section({ id, title, line, children }: { id: string; title: string; line?: ReactNode; children?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mt-16 scroll-mt-28 sm:mt-24">
      <h2 id={`${id}-h`} className="text-[19px] font-medium tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {line && <p className="mt-1.5 max-w-[640px] text-[15px] leading-[1.6] text-ink-3">{line}</p>}
      {children}
    </section>
  )
}

/** One finished screen from the moment, as a still in the same frame as the live hero, captioned with its name. */
function Shot({ shot }: { shot: NonNullable<Topic['groups'][number]['shot']> }) {
  const href = `/${shot.piece.shelf}/${shot.piece.id}`
  return (
    <figure className="mt-5 rounded-[12px] bg-[var(--mount)] p-1 shadow-[0_0_0_1px_var(--line)]">
      <Link href={href} className="ring-focus block overflow-hidden rounded-[8px] shadow-[0_0_0_1px_var(--line)]">
        {/* eslint-disable-next-line @next/next/no-img-element -- a static still, already sized; no loader on Workers */}
        <img src={shot.src} alt={shot.alt} width={1380} height={588} loading="lazy" decoding="async" className="block h-auto w-full" />
      </Link>
      <figcaption className="flex items-center gap-3 px-2.5 pb-1.5 pt-2.5 text-[13px] text-ink-3">
        <span className="min-w-0 flex-1 truncate">
          <span className="text-ink">{nameOf(shot.piece)}</span> · {isPro(shot.piece) ? 'Pro' : 'Free, MIT'}
        </span>
        <Link href={href} className="ring-focus flex shrink-0 items-center gap-1 rounded-[4px] transition-colors hover:text-ink">
          Try it live
          <ArrowUpRight size={12} />
        </Link>
      </figcaption>
    </figure>
  )
}

const nameOf = (p: { shelf: 'components' | 'blocks'; id: string }) => (p.shelf === 'components' ? ENTRIES.find((e) => e.id === p.id)?.name : BLOCKS.find((b) => b.id === p.id)?.name) ?? p.id
const isPro = (p: { shelf: 'components' | 'blocks'; id: string }) => (p.shelf === 'components' ? isProComponent(p.id) : isProBlock(p.id))

/** The topic as data for search and answer engines: what the page is, and every piece on it in order. */
const graph = (t: Topic) => {
  const pieces = t.groups.flatMap((g) => g.pieces)
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.title,
    description: t.description,
    url: url(t.path),
    isPartOf: { '@type': 'WebSite', '@id': `${url()}/#website`, name: 'Detent', url: url() },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: pieces.length,
      itemListElement: pieces.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: nameOf(p), url: url(`/${p.shelf}/${p.id}`) })),
    },
  }
}

const faqGraph = (qs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: qs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.split('`').join('') } })),
})

export function TopicPage({ t }: { t: Topic }) {
  const pieces = t.groups.flatMap((g) => g.pieces)
  const free = pieces.filter((p) => !isPro(p)).length
  const qs = topicQuestions(t)
  return (
    <SitePage>
      <JsonLd data={crumbs([[t.title, t.path]])} />
      <JsonLd data={graph(t)} />
      {qs.length > 0 && <JsonLd data={faqGraph(qs)} />}
      <div className="mx-auto max-w-[1360px] px-4 pb-40 pt-28 sm:px-8 sm:pt-32">
        <header className="max-w-[760px]">
          <h1 className="text-balance text-[clamp(30px,3.4vw,46px)] font-normal leading-[1.1] tracking-[-0.045em] text-ink">{t.title}</h1>
          <p className="mt-3 max-w-[620px] text-[16px] leading-[1.6] text-ink-3">{t.lede}</p>
        </header>

        <div className="mt-10 grid gap-8 border-t border-[var(--line)] pt-8 lg:grid-cols-[minmax(0,680px)_minmax(0,1fr)] lg:gap-16">
          <p className="text-[15px] leading-[1.65] text-ink-2">
            {countLine(t)} {t.answer}
          </p>
          <div className="lg:justify-self-end">
            <p className="text-[13px] text-ink-3">
              {free} of the {pieces.length} pieces here are free. Try one:
            </p>
            <div className="mt-2 max-w-[440px]">
              <CopyCommand fill command={installCommand(t.firstFree, true)} />
            </div>
            <p className="mt-2 text-[13px] text-ink-3">
              Needs React 19 and Tailwind CSS v4.{' '}
              <Link href="/docs" className={A}>
                Get started
              </Link>
            </p>
          </div>
        </div>

        {t.groups.map((g) => (
          <Section key={g.id} id={g.id} title={g.title} line={g.body}>
            {g.shot && <Shot shot={g.shot} />}
            <div className="mt-5">
              <PieceGrid label={g.title} items={g.pieces} />
            </div>
          </Section>
        ))}

        <div className="mx-auto mt-6 max-w-[680px] lg:mx-0">
          <Section id="data" title="Your data, your stack" line={<Inline text={t.data} />} />

          {qs.length > 0 && (
            <Section id="questions" title="Questions">
              <ul className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {qs.map((f) => (
                  <li key={f.q} className="py-4">
                    <h3 className="text-[15px] font-normal text-ink">{f.q}</h3>
                    <p className="mt-1 text-[15px] leading-[1.6] text-ink-3">
                      <Inline text={f.a} />
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px] text-ink-2">
                <Link href="/pro#at-a-glance" className={A}>
                  What Pro includes
                </Link>
              </p>
            </Section>
          )}

          <Section id="limits" title="When to use something else">
            <ul className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {t.limits.map((l) => (
                <li key={l.title} className="py-4">
                  <p className="text-[15px] text-ink">{l.title}</p>
                  <p className="mt-1 text-[15px] leading-[1.6] text-ink-3">{l.body}</p>
                  {l.links && (
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-ink-2">
                      {l.links.map((k) =>
                        k.href.startsWith('/') ? (
                          <Link key={k.href} href={k.href} className={A}>
                            {k.label}
                          </Link>
                        ) : (
                          <a key={k.href} href={k.href} className={A} target="_blank" rel="noreferrer">
                            {k.label}
                          </a>
                        ),
                      )}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="next" title="Read next">
            <ul className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {t.next.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="ring-focus group/next flex items-baseline gap-4 rounded-[6px] py-3.5">
                    <span className="w-[220px] shrink-0 text-[15px] text-ink">{n.label}</span>
                    <span className="min-w-0 flex-1 text-[14px] text-ink-3 max-sm:hidden">{n.line}</span>
                    <ArrowUpRight size={13} className="shrink-0 self-center text-ink-3 transition-transform duration-150 group-hover/next:-translate-y-px group-hover/next:translate-x-px" />
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </SitePage>
  )
}
