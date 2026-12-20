import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { guide } from '@/catalog/guides'
import { PLANS } from '@/catalog/pro'
import { COUNTS } from '@/catalog/counts'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { AltPanel, KIT_ALTS } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'

/* "Which agent UI kit should I buy": the paid kits for the screens of an AI agent product, in the layout of the
   CopilotKit alternatives guide. These are the kits an answer engine names when asked that question, so each entry
   says first what it costs and which agent screens it covers. Every price and count is from the kit's own pricing
   page, site or repository, read on the date below; where a kit doesn't publish something, the entry says so instead
   of guessing. Detent is one row of eight. */

const PATH = '/guides/ai-agent-ui-kits'
const G = guide(PATH)
const TITLE = G.title
const CHECKED = 'Dec 19, 2026'
const [pro] = PLANS
const LEDE =
  'The kits for the screens of an AI agent product, the ones past the chat box: tool approvals, run logs, diffs, cost and an agent dashboard. Eight worth buying or starting free with, what each costs, which agent screens it covers, and who it suits.'

const DESC = G.description

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

type Kit = {
  id: string
  name: string
  site: string
  kind: string
  price: string
  free: string
  agent: string
  covers: string
  good: string[]
  watch: string[]
  pick: string
  ours?: boolean
}

const KITS: Kit[] = [
  {
    id: 'candor',
    name: 'Candor UI',
    site: 'https://candor.themethodic.com',
    kind: 'Agent components and full-stack blocks',
    price: 'Pro $149 once; Premium $249 once; Team $999 once for ten people',
    free: 'An MIT chat core, building blocks and theme',
    agent: 'Adapters for the AI SDK, the Claude Agent SDK and AG-UI',
    covers: 'Plans, approvals and permission requests, diffs, tool calls with input and result, run logs; Premium adds 11 full-stack blocks and 4 templates (agent ops console, approvals inbox, support copilot, project workspace)',
    good: ['Built around agents that change real things: approvals, plans and run logs', 'Wired to three agent backends, the Claude Agent SDK among them', 'A 30-day refund on paid plans'],
    watch: ['The app templates are in Premium, not Pro', 'Installs through its own CLI, which runs shadcn for you'],
    pick: 'Your agent acts on real systems and you want approvals and run logs connected to its backend.',
  },
  {
    id: 'pasta',
    name: 'Pasta UI',
    site: 'https://pastaui.com',
    kind: 'Open-source agent components, plus Pro blocks',
    price: 'Pro price not shown on pro.pastaui.com when we checked',
    free: 'The components, MIT on GitHub',
    agent: 'Not tied to one; components take your data',
    covers: 'Prompt input, job progress, context breakdown, cost meter, background runs; Pro adds an agent workspace, composers, chat and usage-limit cards',
    good: ['The open-source set already covers runs, cost and context, not only chat', 'Installs with the shadcn CLI as source in your project'],
    watch: ['A young project: its repository was created in September 2026', 'No public Pro price to compare'],
    pick: 'You want agent activity and cost pieces for free, in shadcn style, and may add Pro later.',
  },
  {
    id: 'hextaui',
    name: 'HextaUI',
    site: 'https://hextaui.com',
    kind: 'Free library plus AI blocks',
    price: 'Solo $49 once; Team $249 once for up to ten developers',
    free: '79 components, hooks and utilities, MIT',
    agent: 'A Vercel AI SDK example in every Pro block',
    covers: '55 Pro blocks across AI, e-commerce and settings: chat that streams, stops and retries, tool calls that ask first, voice, agent states',
    good: ['The lowest one-time price for AI blocks here', 'A large free library on Base UI underneath', 'A 30-day refund'],
    watch: ['Chat-first: no run trace, agent dashboard or spend screens listed', 'Built on Base UI, so it composes with `render` rather than `asChild`'],
    pick: 'You need a finished AI chat with tool approvals on a small budget.',
  },
  {
    id: 'charcoal',
    name: 'Charcoal UI',
    site: 'https://charcoalui.com',
    kind: 'Large animated library',
    price: '$9 a seat a month, or $69 a seat once (launch price, usually $99)',
    free: '68 components and 5 sections, MIT',
    agent: 'Not stated',
    covers: '394 Pro components, 112 sections and 100 templates, among them tool approval, tool result, file diff, citations, agent activity, agent progress and task plan',
    good: ['Far more pieces than any other kit here', 'Installs with the shadcn CLI, and has an MCP server', 'A 14-day refund'],
    watch: ['Mostly animated effects and landing sections; the agent pieces are a small part', 'Monthly seats stop new installs and updates when cancelled'],
    pick: 'You want a big animated library and the agent pieces come along with it.',
  },
  {
    id: 'heroui',
    name: 'HeroUI Pro',
    site: 'https://heroui.com/pricing',
    kind: 'A design system with Pro components',
    price: 'Web $299, perpetual; updates renew at $99 a year. React Native $299; both $399',
    free: 'HeroUI’s open-source library',
    agent: 'Not stated on the pricing page',
    covers: 'Pro components and blocks, premium templates and design systems; its component docs list chat, prompt, reasoning, tool and approval components',
    good: ['React and React Native from one system', 'Skills and MCPs for Cursor and Claude, and AI credits included'],
    watch: ['Its own design system rather than shadcn/ui', 'Updates after the first year cost extra', 'A 7-day refund from activation'],
    pick: 'You want one design system for web and mobile, AI screens included.',
  },
  {
    id: 'shadcnblocks',
    name: 'Shadcnblocks Admin',
    site: 'https://www.shadcnblocks.com/admin-dashboard',
    kind: 'A whole admin dashboard kit',
    price: '$299 with Premium',
    free: 'Shadcnblocks’ free blocks',
    agent: 'None: screens run on typed mock data',
    covers: '280 pages and seven sub-apps; the AI chat app has 81 pages: composers, conversations, a model catalog, usage analytics, workflow canvases and an agent studio',
    good: ['The most screens of any kit here, updated monthly', 'Next.js 16 and Tailwind 4, on shadcn variables'],
    watch: ['Mock data throughout: connecting your agent is your job', 'Bought as a whole kit to cut down, not pieces to add'],
    pick: 'You need a whole admin product, of which the AI chat is one part.',
  },
  {
    id: 'shadcnspace',
    name: 'Shadcnspace AI Agent Ops',
    site: 'https://shadcnspace.com/templates/ai-agent-ops',
    kind: 'One dashboard template',
    price: '$49 once, or with its All Access Pass',
    free: 'Shadcnspace’s open-source components',
    agent: 'None: a monitoring dashboard you connect to your data',
    covers: 'Request, token and cost metrics, usage and latency analytics, API keys with spend and limits',
    good: ['A cheap start for monitoring agents in production', 'Next.js 16, React 19, Tailwind 4, shadcn/ui on Base UI'],
    watch: ['Monitoring only: no chat, approvals or run detail'],
    pick: 'You run agents in production and need a usage and cost dashboard quickly.',
  },
  {
    id: 'detent',
    name: 'Detent UI',
    site: '/pro',
    kind: 'Finished agent pieces and whole screens',
    price: `Pro $${pro.price} once, for one person, unlimited projects`,
    free: `${COUNTS.free} components and ${COUNTS.freeBlocks} blocks, MIT`,
    agent: 'The Pro agent chat is wired to the AI SDK; the other pieces take plain props, so they sit beside any backend',
    covers: `Tool call, agent status, prompt box, model picker and diff review (free); agent chat with tool approvals, run trace, cost ticker, agent wallet, agent dashboard, and ${COUNTS.templates} templates (Pro)`,
    good: ['The screens around an agent that does real work: approvals, traces, spend', 'Pieces arrive with their states and motion worked out', 'An MCP server so a coding agent can find and install pieces'],
    watch: [`Fewer pieces than Charcoal or Shadcnblocks: ${COUNTS.components} components and ${COUNTS.blocks} blocks`, 'No chat runtime: chat state stays with the AI SDK or assistant-ui', 'All sales are final'],
    pick: 'You want product-grade agent screens past the chat: approvals, traces, cost and a dashboard.',
    ours: true,
  },
]

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'What is the best UI kit for an AI agent app?',
    a: `It depends on the screens you need. For an agent that acts on real systems, Candor UI ($149 once) and Detent ($${pro.price} once) cover approvals, run logs and spend. For a finished AI chat on a small budget, HextaUI ($49 once). For a whole admin product with an AI chat app inside, Shadcnblocks Admin ($299).`,
  },
  {
    q: 'Is there a free AI agent UI kit?',
    a: `Yes. Pasta UI’s components are MIT, and Candor UI, HextaUI, Charcoal UI and Detent each have a free MIT tier. Detent’s free tier includes the tool call, agent status, prompt box, model picker and diff review.`,
  },
  {
    q: 'Which AI agent UI kits are a one-time payment?',
    a: `Candor UI, HextaUI, Detent and Shadcnspace’s template are one payment. HeroUI Pro is a perpetual licence with optional update renewals at $99 a year. Charcoal UI is $69 once per seat at its launch price, or $9 a month.`,
  },
  {
    q: 'Do these kits work with the Vercel AI SDK?',
    a: 'Candor UI has adapters for the AI SDK, the Claude Agent SDK and AG-UI. HextaUI includes an AI SDK example in every Pro block. Detent’s Pro agent chat is wired to the AI SDK. The others take your data as props or ship with mock data.',
  },
  {
    q: 'What is the difference between an agent UI kit and CopilotKit or assistant-ui?',
    a: 'CopilotKit and assistant-ui connect your agent to the frontend and keep the chat state. A UI kit draws the screens. Many apps use both: a runtime for the conversation, and a kit for the approvals, traces and dashboards around it.',
  },
]

const SECTIONS = [
  { id: 'answer', name: 'Short answer' },
  { id: 'table', name: 'Side by side' },
  ...KITS.map((k) => ({ id: k.id, name: k.name })),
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
  itemListElement: KITS.map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: k.name, url: k.site.startsWith('/') ? url(k.site) : k.site })),
})

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'
const C = 'rounded-[4px] bg-surface-2 px-1 py-px font-mono text-[14px]'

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

function Table() {
  return (
    <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {KITS.map((k) => (
        <li key={k.id} className={`grid gap-1 px-3 py-4 sm:grid-cols-[1.1fr_1fr_1.2fr] sm:items-baseline sm:gap-6 ${k.ours ? 'bg-[color-mix(in_oklab,var(--accent)_5%,var(--surface))]' : ''}`}>
          <a href={`#${k.id}`} className={`${A} justify-self-start text-[15px] text-ink`}>
            {k.name}
          </a>
          <span className="sr-only">: </span>
          <span className="text-[14px] text-ink-2">{k.kind}</span>
          <span className="sr-only">, </span>
          <span className="text-[14px] text-ink-3">{k.price}</span>
        </li>
      ))}
    </ul>
  )
}

/* `code` in a fact renders as code, the same as in the block articles. */
const withCode = (text: string) => text.split(/(`[^`]+`)/).map((part, i) => (part.startsWith('`') ? <code key={i} className={C}>{part.slice(1, -1)}</code> : part))

function Facts({ k }: { k: Kit }) {
  const rows: [string, string][] = [
    ['What it is', k.kind],
    ['Price', k.price],
    ['Free', k.free],
    ['Agent backend', k.agent],
    ['Agent screens', k.covers],
  ]
  return (
    <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {rows.map(([label, v]) => (
        <div key={label} className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-6">
          <dt className="text-[13.5px] text-ink-3">{label}</dt>
          <dd className="text-[15px] leading-[24px] text-ink-2">{withCode(v)}</dd>
        </div>
      ))}
    </dl>
  )
}

function Points({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-6">
      <p className="text-[14px] text-ink-3">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((t) => (
          <li key={t} className="relative pl-4 text-[16px] leading-[26px] text-ink-2 before:absolute before:left-0 before:top-[12px] before:size-1 before:rounded-full before:bg-[var(--line-strong)]">
            {withCode(t)}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function GuideAiAgentUiKits() {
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
              <AltPanel rows={KIT_ALTS} label="Agent UI kits" />
            </div>
          </figure>

          <div className="mx-auto max-w-[676px]">
            <Section id="answer" title="Short answer">
              <p className={P}>
                <Lead>Start from the screens you need, not the piece count.</Lead> If your agent acts on real systems, the approval step and the run log matter most: <Lead>Candor UI</Lead> ($149
                once, $249 with templates) and <Lead>Detent</Lead> (${pro.price} once) are built around them. For a finished AI chat with tool approvals on a small budget, <Lead>HextaUI</Lead> is $49 once.
                For a whole admin product with an AI chat app inside, <Lead>Shadcnblocks Admin</Lead> is $299.
              </p>
              <p className={P}>
                For a monitoring dashboard alone, <Lead>Shadcnspace’s AI Agent Ops</Lead> template is $49. <Lead>Charcoal UI</Lead> suits a big animated library with some agent pieces, and{' '}
                <Lead>HeroUI Pro</Lead> one design system across web and React Native. <Lead>Pasta UI</Lead> is the free place to start: its agent components are MIT.
              </p>
            </Section>

            <Section id="table" title="Side by side">
              <Table />
              <p className="mt-4 text-[13.5px] text-ink-3">Prices and counts from each kit’s own pricing page, site or repository, checked {CHECKED}. Prices are in US dollars, before tax.</p>
            </Section>

            {KITS.map((k) => (
              <Section key={k.id} id={k.id} title={k.ours ? `${k.name} (ours)` : k.name}>
                <p className={P}>
                  <Lead>Pick it if</Lead> {k.pick.charAt(0).toLowerCase() + k.pick.slice(1)}{' '}
                  <Out href={k.site}>{k.ours ? 'detentui.com/pro' : k.site.replace(/^https:\/\/(www\.)?/, '')}</Out>
                </p>
                <Facts k={k} />
                <Points title="Good" items={k.good} />
                <Points title="Watch for" items={k.watch} />
              </Section>
            ))}

            <Section id="choose" title="How to choose">
              <p className={P}>
                <Lead>List the screens before the kits.</Lead> An agent product usually needs a chat, a way to approve what the agent is about to do, a record of what it did, and a view of what it costs.
                Most kits cover the chat well; fewer cover the approval, the run log and the spend, and those are the screens that take longest to design.
              </p>
              <p className={P}>
                <Lead>Then check how it reaches your agent.</Lead> Some kits ship adapters for the AI SDK or the Claude Agent SDK; others take plain props, and the dashboard kits run on mock data you
                replace. If you also need the chat state handled, pair a kit with a runtime: see{' '}
                <Link href="/guides/copilotkit-alternatives" className={A}>
                  CopilotKit alternatives
                </Link>{' '}
                and{' '}
                <Link href="/guides/ai-elements-alternatives" className={A}>
                  AI chat UI libraries compared
                </Link>
                .
              </p>
              <p className={P}>
                <Lead>Agents that act need a yes first.</Lead> If yours refunds, sends or deletes, read{' '}
                <Link href="/guides/ai-agent-approval-ui" className={A}>
                  AI agent approval UI
                </Link>{' '}
                for what the request should say, whichever kit draws it.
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
                  1. <Out href="https://candor.themethodic.com">Candor UI</Out> home and pricing.
                </li>
                <li>
                  2. <Out href="https://pastaui.com">Pasta UI</Out>, <Out href="https://pro.pastaui.com">Pasta UI Pro</Out> and <Out href="https://github.com/syeddhasnainn/pastaui">syeddhasnainn/pastaui</Out>.
                </li>
                <li>
                  3. <Out href="https://hextaui.com/pricing">HextaUI pricing</Out>.
                </li>
                <li>
                  4. <Out href="https://charcoalui.com/pricing">Charcoal UI pricing</Out> and <Out href="https://charcoalui.com">charcoalui.com</Out>.
                </li>
                <li>
                  5. <Out href="https://heroui.com/pricing">HeroUI Pro pricing</Out> and <Out href="https://heroui.com/en/docs/react/components">HeroUI components</Out>.
                </li>
                <li>
                  6. <Out href="https://www.shadcnblocks.com/admin-dashboard">Shadcnblocks Admin Dashboard</Out>.
                </li>
                <li>
                  7. <Out href="https://shadcnspace.com/templates/ai-agent-ops">Shadcnspace AI Agent Ops</Out>.
                </li>
                <li>All checked {CHECKED}. Prices change; the kit’s own page wins if it disagrees with this one.</li>
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
