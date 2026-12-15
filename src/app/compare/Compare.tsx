import type { ReactNode } from 'react'
import Link from 'next/link'
import { codeToHtml } from 'shiki'
import { JsonLd, NAME, crumbs, faqGraph, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Rail } from '../guides/human-in-the-loop-approvals/Rail'
import { Snippet } from '../guides/human-in-the-loop-approvals/Snippet'
import { buttonLook } from '@/ui/look'

/* One layout for "<product> vs Detent" pages. The rule for every page that uses it: each claim about the other product
   is sourced in Notes and dated; every reason to pick them is as specific as every reason to pick Detent; no line says
   one is better, only which fits what. Prices and stars are as published on CHECKED. */

export type Row = [label: string, them: string, detent: string]

export type ComparePage = {
  path: string
  title: string
  them: string
  checked: { date: string; iso: string }
  lede: string
  answer: ReactNode
  what: ReactNode
  detent: ReactNode
  chooseThem: ReactNode[]
  chooseDetent: ReactNode[]
  together: ReactNode
  code: string
  /* How the snippet was checked. Real package tests and mocked parts stay on separate lines, so neither reads as the other. */
  codeNote: { date: string; real: ReactNode; mocked: ReactNode; untested: ReactNode }
  table: Row[]
  faq: { q: string; a: string }[]
  notes: { href: string; name: string }[]
  next: { label: string; href: string }[]
}

export const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
export const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

export const Lead = ({ children }: { children: ReactNode }) => <span className="font-medium text-ink">{children}</span>
export const Code = ({ children }: { children: ReactNode }) => <code className="rounded-[4px] bg-surface-2 px-1 py-px font-mono text-[14px] [overflow-wrap:anywhere]">{children}</code>
export const In = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className={A}>
    {children}
  </Link>
)
export const Ref = ({ n }: { n: number }) => (
  <sup className="ml-px">
    <a href={`#note-${n}`} className="ring-focus rounded-[4px] px-px text-[12px] text-ink-3 transition-colors duration-150 hover:text-ink">
      {n}
    </a>
  </sup>
)

async function paint(code: string) {
  'use cache'
  return codeToHtml(code.replace(/^\/\/ \S+\n/, ''), { lang: 'tsx', themes: { light: 'github-light', dark: 'github-dark-default' }, defaultColor: false })
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className="mt-24 scroll-mt-28">
      <h2 id={`${id}-title`} className="text-[clamp(24px,2.2vw,30px)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      <div className="mt-2">{children}</div>
    </section>
  )
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((it, i) => (
        <li key={i} className="relative pl-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]">
          <span aria-hidden className="absolute left-0 top-[13px] size-[5px] rounded-full bg-[var(--line-strong)]" />
          {it}
        </li>
      ))}
    </ul>
  )
}

export async function Compare({ c }: { c: ComparePage }) {
  const html = await paint(c.code)
  const sections = [
    { id: 'what', name: `What ${c.them} is` },
    { id: 'detent', name: 'What Detent is' },
    { id: 'them', name: `Choose ${c.them} when` },
    { id: 'choose-detent', name: 'Choose Detent when' },
    { id: 'together', name: 'Using both' },
    { id: 'table', name: 'Side by side' },
    { id: 'faq', name: 'Questions' },
    { id: 'notes', name: 'Notes' },
  ]
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: c.title,
    description: c.lede,
    url: url(c.path),
    datePublished: c.checked.iso,
    dateModified: c.checked.iso,
    author: { '@type': 'Person', name: 'The maker of Detent UI', url: 'https://x.com/next_gendev' },
    publisher: { '@type': 'Organization', name: NAME, url: url('/') },
  }
  return (
    <SitePage>
      <JsonLd data={crumbs([[c.title, c.path]])} />
      <JsonLd data={article} />
      <JsonLd data={faqGraph(c.faq)} />
      <div className="relative">
        <aside className="absolute inset-y-0 left-6 hidden w-[200px] 2xl:block">
          <div className="sticky top-28 pt-[420px]">
            <Rail items={sections} />
          </div>
        </aside>
        <article className="px-5 pb-40 sm:px-6">
          <header className="mx-auto max-w-[909px] pt-24 text-center sm:pt-32">
            <p className="text-[14px] text-ink-3">
              Checked <time dateTime={c.checked.iso}>{c.checked.date}</time>
              <span className="ml-3">Comparison</span>
            </p>
            <h1 className="mx-auto mt-6 max-w-[860px] text-balance text-[clamp(36px,4.6vw,60px)] font-medium leading-[1.04] tracking-[-0.03em] text-ink">{c.title}</h1>
            <p className="mx-auto mt-7 max-w-[620px] text-balance text-[17px] leading-[28px] text-ink-2">{c.lede}</p>
          </header>

          <div className="mx-auto mt-20 max-w-[676px]">
            <div className="rounded-[8px] bg-surface-2 px-5 py-4">
              <p className="text-[17px] leading-[28px] tracking-[-0.01em] text-ink">
                <Lead>Short answer:</Lead> {c.answer}
              </p>
            </div>
            <p className="mt-4 text-[14px] leading-[22px] text-ink-3">Detent made this page, so weigh it accordingly. Every claim about {c.them} links to its own docs or pricing in the notes.</p>

            <Section id="what" title={`What ${c.them} is`}>
              {c.what}
            </Section>
            <Section id="detent" title="What Detent is">
              {c.detent}
            </Section>
            <Section id="them" title={`Choose ${c.them} when`}>
              <List items={c.chooseThem} />
            </Section>
            <Section id="choose-detent" title="Choose Detent when">
              <List items={c.chooseDetent} />
            </Section>
            <Section id="together" title="Using both">
              {c.together}
              <Snippet code={c.code} html={html} />
              <div className="-mt-4 text-[14px] leading-[22px] text-ink-3">
                <p>How this code was checked, {c.codeNote.date}:</p>
                <dl className="mt-2 grid gap-y-1.5 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-4">
                  <dt className="text-ink">Tested with the real packages</dt>
                  <dd>{c.codeNote.real}</dd>
                  <dt className="mt-1.5 text-ink sm:mt-0">Mocked</dt>
                  <dd>{c.codeNote.mocked}</dd>
                  <dt className="mt-1.5 text-ink sm:mt-0">Not tested</dt>
                  <dd>{c.codeNote.untested}</dd>
                </dl>
              </div>
            </Section>
            <Section id="table" title="Side by side">
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-[14px] leading-[22px]">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-ink-3">
                      <th scope="col" className="w-[28%] py-2.5 pr-4 font-normal" />
                      <th scope="col" className="py-2.5 pr-4 font-normal">{c.them}</th>
                      <th scope="col" className="py-2.5 font-normal">Detent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.table.map(([label, them, detent]) => (
                      <tr key={label} className="border-b border-[var(--line)] align-top">
                        <th scope="row" className="py-2.5 pr-4 font-medium text-ink">{label}</th>
                        <td className="py-2.5 pr-4 text-ink-2">{them}</td>
                        <td className="py-2.5 text-ink-2">{detent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[14px] leading-[22px] text-ink-3">As published on each site on {c.checked.date}. Prices and features change; the notes link the sources.</p>
            </Section>
            <Section id="faq" title="Questions">
              {c.faq.map((f) => (
                <div key={f.q} className="mt-8 first:mt-5">
                  <h3 className="text-[17px] font-medium leading-[28px] tracking-[-0.012em] text-ink">{f.q}</h3>
                  <p className={P.replace('mt-5', 'mt-1')}>{f.a}</p>
                </div>
              ))}
              <div className="mt-12 flex flex-wrap gap-2">
                {c.next.map((n, i) => (
                  <Link key={n.href} href={n.href} {...buttonLook({ variant: i === 0 ? 'primary' : 'secondary', size: 'md', trail: i === 0 })}>
                    {n.label}
                  </Link>
                ))}
              </div>
            </Section>
            <Section id="notes" title="Notes">
              <ol className="mt-1 space-y-2 text-[14px] leading-[24px] text-ink-3">
                {c.notes.map((n, i) => (
                  <li key={n.href} id={`note-${i + 1}`} className="scroll-mt-28">
                    {i + 1}.{' '}
                    <a href={n.href} className={A} target="_blank" rel="noreferrer">
                      {n.name}
                    </a>
                  </li>
                ))}
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
