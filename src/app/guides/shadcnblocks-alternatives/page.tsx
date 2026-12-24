import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { guide } from '@/catalog/guides'
import { BLOCKS } from '@/catalog/blocks'
import { COUNTS } from '@/catalog/counts'
import { ENTRIES } from '@/catalog/meta'
import { FREE_BLOCKS, PLANS, PRO_COMPONENTS, TEAMS } from '@/catalog/pro'
import { TEMPLATES } from '@/catalog/templates'
import { LIBRARIES, RECHECKED } from '@/app/premium-shadcn-components/libraries'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { AltPanel, BLOCK_ALTS } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'

/* "shadcnblocks alternatives", in the layout of the CopilotKit alternatives guide. People searching this already know
   shadcnblocks and are about to pay for a block library, so each entry says first how it differs from shadcnblocks.
   shadcnblocks' facts are from its own pricing page and homepage, read on SB_CHECKED; the other libraries share their
   facts with /premium-shadcn-components (libraries.ts), so the two pages can't disagree. Detent is one row of seven,
   and says plainly that it isn't a marketing-block library. */

const PATH = '/guides/shadcnblocks-alternatives'
const G = guide(PATH)
const TITLE = G.title
const SB_CHECKED = 'Dec 21, 2026'
const [pro] = PLANS
const LEDE =
  'shadcnblocks is the biggest paid shelf of shadcn/ui blocks: 4,029 blocks and 2,785 components from $149, paid once. If you want a subscription instead, a Figma-first kit, more motion, something free, or screens for the inside of a product, these are the seven worth a look.'

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: G.description, path: PATH })

type Alt = {
  id: string
  name: string
  site: string
  kind: string
  price: string
  licence: string
  catalog: string
  versus: string
  good: string[]
  watch: string[]
  pick: string
  ours?: boolean
}

const lib = (id: string) => LIBRARIES.find((l) => l.id === id)!
const priceOf = (id: string) => {
  const l = lib(id)
  return l.sale ? `${l.price} (${l.sale} on sale when we checked)` : l.price
}

const ALTS: Alt[] = [
  {
    id: 'shadcnio',
    name: lib('shadcnio').name,
    site: lib('shadcnio').url,
    kind: 'Block catalog on a subscription',
    price: priceOf('shadcnio'),
    licence: lib('shadcnio').licence,
    catalog: `${lib('shadcnio').blocks} blocks, ${lib('shadcnio').components} components, ${lib('shadcnio').templates} templates`,
    versus: 'More blocks than shadcnblocks and every plan gets all of them, but you pay monthly or yearly instead of once.',
    good: lib('shadcnio').good,
    watch: lib('shadcnio').watch,
    pick: 'You want the largest catalog for a project of a few months and would rather pay monthly than $149 up front.',
  },
  {
    id: 'shadcnstudio',
    name: lib('shadcnstudio').name,
    site: lib('shadcnstudio').url,
    kind: 'Blocks with a matching Figma kit',
    price: priceOf('shadcnstudio'),
    licence: lib('shadcnstudio').licence,
    catalog: '1,100+ blocks, 1,000+ components and 30+ templates, counted across all plans',
    versus: 'A smaller catalog than shadcnblocks, built so designers and developers work from the same parts, with 57 free blocks to start.',
    good: lib('shadcnstudio').good,
    watch: lib('shadcnstudio').watch,
    pick: 'Your team designs in Figma first and wants the code to match the file.',
  },
  {
    id: 'aceternity',
    name: lib('aceternity').name,
    site: lib('aceternity').url,
    kind: 'Animated landing-page sections',
    price: priceOf('aceternity'),
    licence: lib('aceternity').licence,
    catalog: `${lib('aceternity').blocks} blocks, ${lib('aceternity').templates} templates, ${lib('aceternity').free} free`,
    versus: 'Far fewer blocks than shadcnblocks, made to look loud: motion-heavy heroes, backgrounds and effects.',
    good: lib('aceternity').good,
    watch: lib('aceternity').watch,
    pick: 'A launch page has to stand out more than it has to cover every section a SaaS site has.',
  },
  {
    id: 'magicui',
    name: lib('magicui').name,
    site: lib('magicui').url,
    kind: 'Polished marketing sections with motion',
    price: priceOf('magicui'),
    licence: lib('magicui').licence,
    catalog: `${lib('magicui').blocks}, ${lib('magicui').templates} templates`,
    versus: 'One price with templates included, where shadcnblocks keeps its templates for the $299 plan; a much smaller set.',
    good: lib('magicui').good,
    watch: lib('magicui').watch,
    pick: 'You like Magic UI’s free animated components and want whole pages in the same style.',
  },
  {
    id: 'tailark',
    name: lib('tailark').name,
    site: lib('tailark').url,
    kind: 'Calm, restrained marketing blocks',
    price: priceOf('tailark'),
    licence: lib('tailark').licence,
    catalog: '“Hundreds” of blocks, in its own words; no exact count published',
    versus: 'A quieter look than shadcnblocks and far fewer blocks to choose from, which some people find faster.',
    good: lib('tailark').good,
    watch: lib('tailark').watch,
    pick: 'You want a serious, well-spaced marketing site and less choice to wade through.',
  },
  {
    id: 'shadcn-blocks',
    name: 'shadcn/ui blocks',
    site: 'https://ui.shadcn.com/blocks',
    kind: 'The official free blocks',
    price: 'Free',
    licence: 'Open source (MIT)',
    catalog: 'A dashboard with sidebar, charts and data table, sidebars, login and signup pages',
    versus: 'A few dozen app blocks from shadcn itself, against shadcnblocks’ thousands; no marketing sections.',
    good: ['Free, from the shadcn/ui team, installed with the same CLI', 'The sidebar and dashboard are a sound start for an app shell'],
    watch: ['App shells and auth only: no heroes, pricing or landing pages', 'A small set, so most screens are still yours to build'],
    pick: 'You need an app shell, sign-in and a dashboard to start from, and don’t want to pay yet.',
  },
  {
    id: 'detent',
    name: 'Detent UI',
    site: '/',
    kind: 'Interactive product pieces and screens',
    price: `${COUNTS.free} components and ${FREE_BLOCKS.length} blocks free; Pro $${pro.price} once`,
    licence: 'Free pieces MIT; Pro for one person, unlimited projects and client work',
    catalog: `${ENTRIES.length} components (${PRO_COMPONENTS.length} Pro), ${BLOCKS.length} blocks, ${TEMPLATES.length} templates including a full agent app`,
    versus: 'Not a marketing-block library: a small set of pieces for the inside of a product, each one working live, where shadcnblocks is mostly sections for the outside.',
    good: ['Pieces that respond: charts you ask, runs you watch, approvals before an agent acts', 'One payment covers every piece and template, with lifetime updates', 'Installs with the shadcn CLI and takes your theme'],
    watch: ['The smallest catalog here, and few landing-page sections', 'A new library, launched in 2026', 'No Figma kit'],
    pick: 'You are building the product itself, a dashboard or an AI agent app, rather than its landing page.',
    ours: true,
  },
]

const SB_FACTS: [string, string][] = [
  ['Price', 'Pro $149, Premium $299, Elite $399, paid once for one person; Team plans $349, $499 and $599 for up to 10 people'],
  ['Catalog', '4,029 blocks (3,699 on the paid plans) and 2,785 components; 23 Next.js and Astro marketing templates on Premium and Elite'],
  ['App screens', 'An Admin Kit with Premium: a 280-page Next.js 16 admin dashboard with seven apps, AI chat among them'],
  ['Install', 'shadcn CLI and MCP, an IDE extension for VS Code and Cursor, and a page builder on Elite'],
  ['Updates', 'Lifetime on every plan'],
  ['Refunds', 'Generally none on digital goods, per its pricing page; contact support for exceptional cases'],
]

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'What is the best alternative to shadcnblocks?',
    a: 'It depends on why you are leaving. For an even bigger catalog on a subscription, shadcn.io. For a Figma kit that matches the code, shadcn studio. For motion-heavy landing pages, Aceternity UI Pro or Magic UI Pro. For something free, shadcn/ui’s own blocks. For the screens inside a product, like dashboards and AI agent apps, Detent.',
  },
  {
    q: 'Is there a free alternative to shadcnblocks?',
    a: 'Yes. shadcn/ui’s own blocks are free and open source: a dashboard, sidebars, login and signup pages. Most paid libraries also have a free tier: shadcn studio has 57 free blocks, Aceternity over 100 free components, Tailark free blocks, and Detent free components and blocks under MIT.',
  },
  {
    q: 'Is shadcnblocks worth it?',
    a: 'If you build many marketing sites, probably: it has by far the most blocks, lifetime updates and client work on every plan. Note that the $149 Pro plan has no templates or Admin Kit; those start at $299. It generally doesn’t refund, so try its free blocks first.',
  },
  {
    q: 'Does shadcnblocks have a team plan?',
    a: 'Yes. Its pricing page lists Pro Team, Premium Team and Elite Team at $349, $499 and $599, paid once, each for up to 10 people.',
  },
  {
    q: 'shadcnblocks or shadcn.io?',
    a: 'shadcnblocks is paid once, from $149. shadcn.io is a subscription from $49 a month with more blocks, but its $49 Individual plan doesn’t allow commercial use; its Team plan and up do. Paying once suits a long-running product; a subscription suits a big catalog for a short project.',
  },
]

const SECTIONS = [
  { id: 'answer', name: 'Short answer' },
  { id: 'shadcnblocks', name: 'What shadcnblocks gives you' },
  { id: 'table', name: 'Side by side' },
  ...ALTS.map((l) => ({ id: l.id, name: l.name })),
  { id: 'choose', name: 'How to choose' },
  { id: 'faq', name: 'Questions' },
  { id: 'notes', name: 'Notes' },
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

const listGraph = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: TITLE,
  itemListElement: ALTS.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.name, url: l.site.startsWith('/') ? url(l.site) : l.site })),
})

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

const Lead = ({ children }: { children: ReactNode }) => <span className="font-medium text-ink">{children}</span>
const Out = ({ href, children }: { href: string; children: ReactNode }) =>
  href.startsWith('/') ? (
    <Link href={href} className={A}>
      {children}
    </Link>
  ) : (
    <a href={href} className={A} target="_blank" rel="noreferrer">
      {children}
    </a>
  )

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

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-6">
          <dt className="text-[13.5px] text-ink-3">{k}</dt>
          <dd className="text-[15px] leading-[24px] text-ink-2">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

/* The table's price: the list price alone, so the row stays one line; the section has the sale price and free tier. */
const short = (l: Alt) => (l.ours ? `Free + $${pro.price}` : (LIBRARIES.find((x) => x.id === l.id)?.price ?? l.price))

function Table() {
  return (
    <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {ALTS.map((l) => (
        <li key={l.id} className={`grid gap-1 px-3 py-4 sm:grid-cols-[1.1fr_1.2fr_1fr] sm:items-baseline sm:gap-6 ${l.ours ? 'bg-[color-mix(in_oklab,var(--accent)_5%,var(--surface))]' : ''}`}>
          <a href={`#${l.id}`} className={`${A} justify-self-start text-[15px] text-ink`}>
            {l.name}
          </a>
          <span className="sr-only">: </span>
          <span className="text-[14px] text-ink-2">{l.kind}</span>
          <span className="sr-only">, </span>
          <span className="text-[14px] text-ink-3">{short(l)}</span>
        </li>
      ))}
    </ul>
  )
}

function Points({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-6">
      <p className="text-[14px] text-ink-3">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((t) => (
          <li key={t} className="relative pl-4 text-[16px] leading-[26px] text-ink-2 before:absolute before:left-0 before:top-[12px] before:size-1 before:rounded-full before:bg-[var(--line-strong)]">
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function GuideShadcnblocksAlternatives() {
  const team = TEAMS.map((t) => `$${t.price} for ${t.seats}`).join(', ')
  return (
    <SitePage>
      <JsonLd data={crumbs([['Guides', '/guides'], [TITLE, PATH]])} />
      <JsonLd data={articleGraph()} />
      <JsonLd data={listGraph()} />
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
              {G.updated && (
                <span className="ml-3 whitespace-nowrap">
                  Updated <time dateTime={G.updated.iso}>{G.updated.date}</time>
                </span>
              )}
              <span className="ml-3">{G.topic}</span>
            </p>
            <h1 className="mx-auto mt-6 max-w-[860px] text-balance text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">{TITLE}</h1>
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">{LEDE}</p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[560px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)] sm:w-[46%]">
              <AltPanel rows={BLOCK_ALTS} label="Instead of shadcnblocks" />
            </div>
          </figure>

          <div className="mx-auto max-w-[676px]">
            <Section id="answer" title="Short answer">
              <p className={P}>
                <Lead>There is no one swap; it depends on why you are looking.</Lead> For an even bigger catalog on a subscription, <Lead>shadcn.io</Lead>. For a Figma kit that matches the code,{' '}
                <Lead>shadcn studio</Lead>. For landing pages that move, <Lead>Aceternity UI Pro</Lead> or <Lead>Magic UI Pro</Lead>; for a calmer look, <Lead>Tailark</Lead>. For nothing to pay,{' '}
                <Lead>shadcn/ui’s own blocks</Lead>.
              </p>
              <p className={P}>
                If what you are building is the product rather than its marketing site, the screens people use every day matter more than the number of hero sections. <Lead>Detent</Lead> is a much smaller
                library made for that: dashboards, data and AI agent screens that respond when you touch them. We make it, so it sits here as one row of seven, weak spots included.
              </p>
            </Section>

            <Section id="shadcnblocks" title="What shadcnblocks gives you">
              <p className={P}>
                <Lead>Know what you would be leaving.</Lead> From its own pricing page and homepage, read {SB_CHECKED}:
              </p>
              <Rows rows={SB_FACTS} />
              <p className={P}>
                <Lead>Why people look elsewhere</Lead> usually comes down to one of four things: the $149 plan has no templates, the catalog is mostly marketing sections, thousands of options take time to
                search, or they want a subscription, a Figma-first kit or more motion. If none of those is you, shadcnblocks is a strong pick.
              </p>
            </Section>

            <Section id="table" title="Side by side">
              <Table />
              <p className="mt-4 text-[13.5px] text-ink-3">
                Prices for one person, in USD, paid once unless marked. Other libraries’ prices re-checked {RECHECKED.date}, from each one’s own pages; the full comparison, with licences and updates, is in{' '}
                <Link href="/premium-shadcn-components" className={A}>
                  premium shadcn/ui libraries compared
                </Link>
                .
              </p>
            </Section>

            {ALTS.map((l) => (
              <Section key={l.id} id={l.id} title={l.ours ? `${l.name} (ours)` : l.name}>
                <p className={P}>
                  <Lead>Pick it if</Lead> {l.pick.charAt(0).toLowerCase() + l.pick.slice(1)}{' '}
                  <Out href={l.site}>{l.ours ? 'detentui.com' : l.site.replace(/^https:\/\/(www\.)?/, '')}</Out>
                </p>
                <Rows
                  rows={[
                    ['What it is', l.kind],
                    ['Vs shadcnblocks', l.versus],
                    ['Price', l.price],
                    ['Licence', l.licence],
                    ['Catalog', l.catalog],
                  ]}
                />
                <Points title="Good" items={l.good} />
                <Points title="Watch for" items={l.watch} />
                {l.ours && (
                  <p className={P}>
                    See what you get on{' '}
                    <Link href="/pro" data-cta="guide-sb-alt" className={A}>
                      Detent Pro
                    </Link>
                    , ${pro.price} once, or for a team: {team}. Or start with the <Out href="/components">free components</Out>.
                  </p>
                )}
              </Section>
            ))}

            <Section id="choose" title="How to choose">
              <p className={P}>
                <Lead>Start from what you are building.</Lead> A marketing site needs sections, and shadcnblocks and shadcn.io have the most. A launch page that has to stand out needs motion: Aceternity and
                Magic UI. The inside of a product needs screens people use all day; shadcnblocks’ Admin Kit, shadcn.io and shadcn studio sell dashboards and tables, and Detent puts its effort into pieces
                that respond.
              </p>
              <p className={P}>
                <Lead>Then how you pay.</Lead> Paying once suits a product you will work on for years. A subscription suits a big catalog for a short project. Check the licence for seats and client work.
              </p>
              <p className={P}>
                <Lead>Then try before you pay.</Lead> Every option here has something free. Install one piece into your real project, switch to dark mode and open it on your phone. For AI agent products
                specifically, see{' '}
                <Link href="/guides/ai-agent-ui-kits" className={A}>
                  AI agent UI kits compared
                </Link>
                .
              </p>
            </Section>

            <Section id="faq" title="Questions">
              {FAQ.map((f) => (
                <div key={f.q} className="mt-8 first:mt-5">
                  <h3 className="text-[17px] font-medium leading-[28px] tracking-[-0.012em] text-ink">{f.q}</h3>
                  <p className={P.replace('mt-5', 'mt-1')}>{f.a}</p>
                </div>
              ))}
            </Section>

            <Section id="notes" title="Notes">
              <ol className="mt-1 space-y-2 text-[14px] leading-[24px] text-ink-3">
                <li>
                  1. <Out href="https://www.shadcnblocks.com/pricing">shadcnblocks pricing</Out> and <Out href="https://www.shadcnblocks.com">shadcnblocks.com</Out>, read {SB_CHECKED}.
                </li>
                <li>
                  2. <Out href="https://ui.shadcn.com/blocks">shadcn/ui blocks</Out>, read {SB_CHECKED}.
                </li>
                <li>
                  3. The other libraries: their own pricing, licence and docs pages, as listed in{' '}
                  <Link href="/premium-shadcn-components" className={A}>
                    premium shadcn/ui libraries compared
                  </Link>
                  , prices re-checked {RECHECKED.date}.
                </li>
                <li>No affiliate links: we earn nothing if you buy another library. Prices change; the library’s own page wins if it disagrees with this one.</li>
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
