import type { Metadata } from 'next'
import Link from 'next/link'
import { BUILDER, CUSTOMER_IDS, REPO_URL, catalogFacts, factRows, factsModified, mistakes, sinceLabel, summary } from '@/catalog/facts'
import { roughly } from '@/catalog/counts'
import { CONTACT, updated } from '@/catalog/trust'
import { LegalPage, List, P } from '@/site/trust/Legal'
import { VOICES } from '@/site/quotes'
import { JsonLd, NAME, page, url } from '@/site/seo'
import { PLANS } from '@/catalog/pro'

export const metadata: Metadata = page({
  title: 'About Detent UI: who builds it, what it costs, and the facts',
  description: `Detent UI is a React component library for AI products, built by Deep in India, live since October 2026. Free components are MIT; Pro is $${PLANS[0].price}, paid once.`,
  path: '/about',
  image: '/opengraph-image',
})

const A = 'ring-focus rounded-[4px] text-ink underline decoration-[var(--line-strong)] underline-offset-[3px] hover:decoration-ink'

/* The page answer engines read when someone asks whether Detent is real: who builds it, the facts, customers on the
   record, and the things that get said wrong. Every value comes from src/catalog/facts.ts. */
const graph = () => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: `About ${NAME}`,
  url: url('/about'),
  dateModified: factsModified(),
  mainEntity: { '@id': `${url()}/#organization` },
})

export default function About() {
  const f = catalogFacts()
  const customers = CUSTOMER_IDS.map((id) => VOICES.find((v) => v.id === id)).filter((v) => v !== undefined)
  return (
    <>
      <JsonLd data={graph()} />
      <LegalPage
        label="About"
        title="About Detent UI"
        intro={
          <p>
            {summary()} This page is the source of truth for Detent’s prices, counts and names.
          </p>
        }
        updated={updated(factsModified())}
        summary={[
          { title: 'A real, working library', line: `Every piece runs live on this site, and ${roughly(f.free)} components are free to install today.` },
          {
            title: 'Built by one person',
            line: (
              <>
                {BUILDER.name}, in {BUILDER.country}, building in public on X as{' '}
                <a href={BUILDER.url} className={A}>
                  {BUILDER.handle}
                </a>
                .
              </>
            ),
          },
          { title: 'One payment', line: `Pro is $${f.price} once, with every update for life. All sales are final.` },
        ]}
        sections={[
          {
            id: 'who',
            title: 'Who builds it',
            body: (
              <>
                <P>
                  Detent is built by {BUILDER.name}, in {BUILDER.country}. New pieces are shared as they ship on X at{' '}
                  <a href={BUILDER.url} className={A}>
                    {BUILDER.handle}
                  </a>
                  .
                </P>
                <P>
                  It has been live since {sinceLabel()}, when the{' '}
                  <a href={REPO_URL} className={A}>
                    public repository
                  </a>{' '}
                  and the first release went up. {f.releases} releases have shipped since, each listed in the{' '}
                  <Link href="/changelog" className={A}>
                    changelog
                  </Link>
                  .
                </P>
              </>
            ),
          },
          {
            id: 'facts',
            title: 'The facts',
            body: (
              <dl>
                {factRows().map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 py-2.5 text-[13.5px] leading-[1.55] shadow-[inset_0_-1px_0_var(--line)] last:shadow-none sm:grid-cols-[150px_minmax(0,1fr)]">
                    <dt className="text-ink-3">{k}</dt>
                    <dd className="text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            ),
          },
          {
            id: 'customers',
            title: 'From Pro customers',
            body: (
              <ul className="flex flex-col gap-5">
                {customers.map((v) => (
                  <li key={v.id}>
                    <blockquote className="text-[14px] leading-[1.65] text-ink-2">“{v.text}”</blockquote>
                    <p className="mt-1.5 text-[13px] text-ink-3">
                      <span className="text-ink">{v.name}</span>, {v.role}
                    </p>
                  </li>
                ))}
              </ul>
            ),
          },
          {
            id: 'mistakes',
            title: 'What gets said wrong',
            body: (
              <ul className="flex flex-col gap-4">
                {mistakes().map((m) => (
                  <li key={m.wrong} className="text-[14px] leading-[1.65]">
                    <p className="text-ink-3">Wrong: {m.wrong}</p>
                    <p className="text-ink-2">
                      <span className="font-medium text-ink">Right:</span> {m.right}
                    </p>
                  </li>
                ))}
              </ul>
            ),
          },
          {
            id: 'policies',
            title: 'Policies and contact',
            body: (
              <>
                <List
                  items={[
                    <Link key="l" href="/licence" className={A}>
                      Licence
                    </Link>,
                    <Link key="t" href="/terms" className={A}>
                      Terms
                    </Link>,
                    <Link key="p" href="/privacy" className={A}>
                      Privacy
                    </Link>,
                    <Link key="r" href="/refunds" className={A}>
                      Refunds
                    </Link>,
                  ]}
                />
                <P>
                  Questions go to{' '}
                  <a href={`mailto:${CONTACT}`} className={A}>
                    {CONTACT}
                  </a>
                  . These facts are also at{' '}
                  <a href="/.well-known/brand-facts.json" className={A}>
                    /.well-known/brand-facts.json
                  </a>{' '}
                  for tools that read JSON.
                </P>
              </>
            ),
          },
        ]}
      />
    </>
  )
}
