import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { guide } from '@/catalog/guides'
import { PLANS } from '@/catalog/pro'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { AltPanel, COPILOT_ALTS } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'

/* "CopilotKit alternatives", in the layout of the AI Elements alternatives guide. People searching this already know what
   CopilotKit does and want the other ways to put an agent in front of users, so the first thing each entry says is which
   agent backends it speaks. Every fact is from the library's own site, docs, repository or npm package, read on the date
   below; Detent is one row of six, and the CopilotKit vs Detent page covers the two side by side. */

const PATH = '/guides/copilotkit-alternatives'
const G = guide(PATH)
const TITLE = G.title
const CHECKED = 'Dec 19, 2026'
const [pro] = PLANS
const LEDE =
  'CopilotKit connects an agent framework to your frontend: chat, generative UI, shared state and human approvals over its AG-UI protocol. If you are weighing what else does that job, these are the six worth a look, with the agent backends each one speaks, what it costs, and who it suits.'

const DESC = G.description

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

type Lib = {
  id: string
  name: string
  site: string
  kind: string
  price: string
  licence: string
  backends: string
  covers: string
  good: string[]
  watch: string[]
  pick: string
  ours?: boolean
}

const LIBS: Lib[] = [
  {
    id: 'assistant-ui',
    name: 'assistant-ui',
    site: 'https://www.assistant-ui.com',
    kind: 'Chat runtime plus components',
    price: 'Free; optional assistant-cloud free to 200 monthly users, Pro $50 a month',
    licence: 'MIT',
    backends: 'Vercel AI SDK, LangGraph and LangChain, AG-UI and A2A, Google ADK, or your own data stream',
    covers: 'Thread, composer, tool calls rendered as React components, inline human approvals, frontend actions for the model, attachments, thread history',
    good: [
      'Speaks AG-UI, the protocol CopilotKit made, so an agent already built for CopilotKit can keep its backend',
      'Handles chat state for you: streaming, tool calls, attachments and thread history',
      'A first-party adapter for the AI SDK as well as LangGraph',
    ],
    watch: ['A runtime you install from npm, so part of it is not code you own', 'Saved threads need its cloud or your own backend'],
    pick: 'You want the closest swap: a full chat runtime that still talks to your agent framework.',
  },
  {
    id: 'ai-elements',
    name: 'shadcn/ui AI Elements',
    site: 'https://ui.shadcn.com/docs/ai-elements',
    kind: 'Patterns you copy in',
    price: 'Free',
    licence: 'MIT',
    backends: 'The Vercel AI SDK: it renders AI SDK message parts',
    covers: 'Chat, message, prompt input, reasoning, tool, confirmation, sources, model selector, plan, queue, task and more',
    good: ['Source files in your repo, built on the same components as the rest of your shadcn/ui app', 'A Confirmation pattern for asking before a tool runs', 'Maintained by the shadcn/ui team'],
    watch: ['Components only: connecting LangGraph, CrewAI or another agent framework is your job', 'Patterns, not finished screens: states and motion are yours to design'],
    pick: 'Your agent runs on the AI SDK and you want the least to install.',
  },
  {
    id: 'langgraph',
    name: 'LangGraph useStream',
    site: 'https://www.npmjs.com/package/@langchain/react',
    kind: 'React hooks',
    price: 'Free',
    licence: 'MIT',
    backends: 'A LangGraph Agent Server, or your own server through a custom transport',
    covers: 'A thread’s messages, state, tool calls, interrupts and subagents, a queue for messages sent during a run, types from your agent',
    good: ['First-party for LangGraph and Deep Agents, from LangChain', 'Interrupts are how a LangGraph agent waits for a person, and the hook hands them to you', 'A run keeps going when the tab closes, and reloading joins it'],
    watch: ['Hooks, not components: you draw every screen yourself or pair it with a component library', 'LangChain’s ready-made agent-chat-ui starter was archived on Nov 3, 2026'],
    pick: 'Your agent is built on LangGraph and you want its own hooks with no layer in between.',
  },
  {
    id: 'chatkit',
    name: 'OpenAI ChatKit',
    site: 'https://developers.openai.com/api/docs/guides/chatkit',
    kind: 'Embeddable chat UI',
    price: 'Free library',
    licence: 'Apache 2.0',
    backends: 'Your own server, built with the ChatKit Python SDK',
    covers: 'A complete chat interface for an agent, as React bindings (`ChatKit`, `useChatKit`) or a web component',
    good: ['A finished chat to drop in, from OpenAI', 'Framework-agnostic, with React bindings'],
    watch: ['Agent Builder shut down on Nov 30, 2026: apps that used a workflow ID must move to a custom server', 'Its docs don’t say whether models from other providers work'],
    pick: 'Your agent is built on OpenAI and you want a finished chat window more than a custom interface.',
  },
  {
    id: 'thesys',
    name: 'Thesys',
    site: 'https://www.thesys.dev',
    kind: 'Generative UI API',
    price: 'Free to 3,000 calls a month; Build $49 a month; Grow $499 a month',
    licence: 'A hosted API (OpenUI Cloud, formerly C1); self-hosting on the custom Scale plan',
    backends: 'Your own model key on the free plan',
    covers: 'Model output turned into interactive UI, so the agent answers with an interface rather than text',
    good: ['Generative UI without designing each component', 'A free tier for trying it'],
    watch: ['Priced per API call above each plan', 'The pages we read don’t name a React SDK or its licence'],
    pick: 'You want the model to generate the interface instead of designing each screen.',
  },
  {
    id: 'detent',
    name: 'Detent UI',
    site: '/',
    kind: 'Finished pieces you copy in',
    price: `Free pieces; Pro $${pro.price} once`,
    licence: 'Free pieces MIT; Pro for one person, unlimited projects',
    backends: 'The Pro agent chat is wired to the AI SDK; the free pieces take plain props, so they work beside CopilotKit, LangGraph or anything else',
    covers: 'Tool call, agent status, prompt box, model picker, diff review (free); agent chat with tool approvals, run trace, cost ticker, agent wallet, agent dashboard (Pro)',
    good: ['Pieces arrive finished: states, motion and real content worked out', 'The screens around an agent that does real work: approvals, run traces, spend', 'Installs with the shadcn CLI and takes your theme'],
    watch: ['No runtime and no agent connection: that stays with CopilotKit, the AI SDK or your own code', 'A smaller set of chat parts than assistant-ui or AI Elements'],
    pick: 'You keep your agent connection and want product-grade agent screens on top of it.',
    ours: true,
  },
]

/* Looked at and left out, with the reason, so readers don't have to check them again. */
const SKIPPED: { name: string; why: string }[] = [
  { name: 'Tambo', why: 'its hosted cloud stopped on Oct 31, 2026; the MIT generative UI SDK can still be self-hosted with Docker' },
  { name: 'LangChain agent-chat-ui', why: 'archived on Nov 3, 2026; LangGraph’s useStream hook is the maintained path' },
  { name: 'Chainlit', why: 'a Python framework whose repository is now archived' },
  { name: 'AG-UI', why: 'the protocol CopilotKit made, not a replacement for it; assistant-ui speaks it too' },
]

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'What is the best alternative to CopilotKit?',
    a: 'assistant-ui is the closest swap: an MIT chat runtime with components that speaks AG-UI, CopilotKit’s protocol, as well as LangGraph, the AI SDK and Google ADK. If your agent runs on LangGraph, its own useStream hook is the lightest path; on the AI SDK, shadcn/ui AI Elements.',
  },
  {
    q: 'Is there an open-source alternative to CopilotKit?',
    a: 'Yes. assistant-ui, shadcn/ui AI Elements and LangGraph’s @langchain/react are MIT, and OpenAI’s ChatKit is Apache 2.0. Tambo’s generative UI SDK is MIT too, but its hosted cloud has closed, so it runs only self-hosted.',
  },
  {
    q: 'Is assistant-ui better than CopilotKit?',
    a: 'They lean different ways. CopilotKit connects an agent framework to your whole app, with shared state and frontend tools, across React, Angular, Vue and React Native. assistant-ui is a chat runtime for React that handles streaming, tool calls and thread history. Choose assistant-ui for the chat; choose CopilotKit when the agent has to work inside the rest of the app.',
  },
  {
    q: 'Does CopilotKit work with the Vercel AI SDK?',
    a: 'CopilotKit’s docs list the agent frameworks it connects to over AG-UI, among them LangGraph, Mastra, CrewAI, Google ADK, PydanticAI and the OpenAI Agents SDK; the Vercel AI SDK is not on that list. For an AI SDK app, assistant-ui and shadcn/ui AI Elements plug in directly.',
  },
  {
    q: 'Is CopilotKit free?',
    a: 'Its code is MIT. Its pricing page lists a free Developer Edition for non-production use with a renewable 30-day licence, a hosted free tier of 1,000 interactions a month, and pay as you go from $49 a month with 10,000 interactions.',
  },
]

const SECTIONS = [
  { id: 'answer', name: 'Short answer' },
  { id: 'table', name: 'Side by side' },
  ...LIBS.map((l) => ({ id: l.id, name: l.name })),
  { id: 'versus', name: 'CopilotKit vs assistant-ui' },
  { id: 'skipped', name: 'Left out' },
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
  itemListElement: LIBS.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.name, url: l.site.startsWith('/') ? url(l.site) : l.site })),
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
      {LIBS.map((l) => (
        <li key={l.id} className={`grid gap-1 px-3 py-4 sm:grid-cols-[1.1fr_1fr_1.2fr] sm:items-baseline sm:gap-6 ${l.ours ? 'bg-[color-mix(in_oklab,var(--accent)_5%,var(--surface))]' : ''}`}>
          <a href={`#${l.id}`} className={`${A} justify-self-start text-[15px] text-ink`}>
            {l.name}
          </a>
          <span className="sr-only">: </span>
          <span className="text-[14px] text-ink-2">{l.kind}</span>
          <span className="sr-only">, </span>
          <span className="text-[14px] text-ink-3">{l.price}</span>
        </li>
      ))}
    </ul>
  )
}

/* `code` in a fact renders as code, the same as in the block articles. */
const withCode = (text: string) => text.split(/(`[^`]+`)/).map((part, i) => (part.startsWith('`') ? <code key={i} className={C}>{part.slice(1, -1)}</code> : part))

function Facts({ l }: { l: Lib }) {
  const rows: [string, string][] = [
    ['What it is', l.kind],
    ['Agent backends', l.backends],
    ['Price', l.price],
    ['Licence', l.licence],
    ['Covers', l.covers],
  ]
  return (
    <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-6">
          <dt className="text-[13.5px] text-ink-3">{k}</dt>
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
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function GuideCopilotKitAlternatives() {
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
              <AltPanel rows={COPILOT_ALTS} label="Instead of CopilotKit" />
            </div>
          </figure>

          <div className="mx-auto max-w-[676px]">
            <Section id="answer" title="Short answer">
              <p className={P}>
                <Lead>The closest swap is assistant-ui.</Lead> It is an MIT chat runtime with components, and it speaks AG-UI, the protocol CopilotKit made, as well as LangGraph, the AI SDK and Google ADK, so
                your agent can stay where it is. If your agent runs on <Lead>LangGraph</Lead>, its own <code className={C}>useStream</code> hook is the lightest path; on the <Lead>AI SDK</Lead>, shadcn/ui’s
                AI Elements. <Lead>OpenAI ChatKit</Lead> drops in a finished chat for agents built on OpenAI, and <Lead>Thesys</Lead> generates the interface from the model’s answer.
              </p>
              <p className={P}>
                Whichever connects your agent, the screens around it can come from a component library. <Lead>Detent</Lead> has the approval step, run trace and spend for an agent that does real work,
                and it sits beside any of these, CopilotKit included. For the two side by side, see{' '}
                <Link href="/compare/copilotkit" className={A}>
                  CopilotKit vs Detent
                </Link>
                .
              </p>
            </Section>

            <Section id="table" title="Side by side">
              <Table />
              <p className="mt-4 text-[13.5px] text-ink-3">Prices and details from each library’s own site, docs, repository or npm package, checked {CHECKED}.</p>
            </Section>

            {LIBS.map((l) => (
              <Section key={l.id} id={l.id} title={l.ours ? `${l.name} (ours)` : l.name}>
                <p className={P}>
                  <Lead>Pick it if</Lead> {l.pick.charAt(0).toLowerCase() + l.pick.slice(1)}{' '}
                  <Out href={l.site}>{l.ours ? 'detentui.com' : l.site.replace(/^https:\/\/(www\.)?/, '')}</Out>
                </p>
                <Facts l={l} />
                <Points title="Good" items={l.good} />
                <Points title="Watch for" items={l.watch} />
              </Section>
            ))}

            <Section id="versus" title="CopilotKit vs assistant-ui">
              <p className={P}>
                <Lead>They overlap on the chat and part ways after it.</Lead> CopilotKit is built to put an agent inside your whole app: the agent shares state with the app, calls tools in the frontend, and
                reaches React, Angular, Vue and React Native, plus Slack and Teams on its cloud. assistant-ui is built around the chat itself: a React runtime that keeps the thread, streaming, tool calls and
                history, with components you restyle.
              </p>
              <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                <div aria-hidden className="hidden py-2 text-[13px] text-ink-3 sm:grid sm:grid-cols-[140px_1fr_1fr] sm:gap-6">
                  <span />
                  <span>CopilotKit</span>
                  <span>assistant-ui</span>
                </div>
                {(
                  [
                    ['Built around', 'The agent inside your app', 'The chat'],
                    ['Agent backends', 'LangGraph, Mastra, CrewAI, Google ADK, PydanticAI, OpenAI Agents SDK and more, over AG-UI', 'AI SDK, LangGraph, AG-UI and A2A, Google ADK, your own stream'],
                    ['Frontends', 'React, Angular, Vue, React Native', 'React'],
                    ['Approvals', 'Human-in-the-loop hooks', 'Inline approvals in the thread'],
                    ['Price', 'MIT; hosted free to 1,000 interactions a month, then from $49 a month', 'MIT; cloud free to 200 monthly users, then $50 a month'],
                  ] as const
                ).map(([k, a, b]) => (
                  <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr_1fr] sm:gap-6">
                    <dt className="text-[13.5px] text-ink-3">{k}</dt>
                    <dd className="text-[15px] leading-[24px] text-ink-2">
                      <span className="text-ink-3 sm:hidden">CopilotKit: </span>
                      {a}
                    </dd>
                    <dd className="text-[15px] leading-[24px] text-ink-2">
                      <span className="text-ink-3 sm:hidden">assistant-ui: </span>
                      {b}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className={P}>
                <Lead>Stay on CopilotKit</Lead> when the agent has to read and change the rest of your app, or you ship beyond React. <Lead>Move to assistant-ui</Lead> when the chat is the product and you
                want its state handled in React, with your agent backend unchanged through AG-UI.
              </p>
            </Section>

            <Section id="skipped" title="Left out, and why">
              <ul className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {SKIPPED.map((s) => (
                  <li key={s.name} className="py-4 text-[15px] leading-[24px] text-ink-2">
                    <span className="text-ink">{s.name}</span>: {s.why}.
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="choose" title="How to choose">
              <p className={P}>
                <Lead>Start from where your agent runs.</Lead> The backend decides more than the UI does. An agent on LangGraph has its own hook; one on the AI SDK has AI Elements and assistant-ui; one built on
                OpenAI has ChatKit; one on several frameworks, or one you may change, is what AG-UI is for, through CopilotKit or assistant-ui.
              </p>
              <p className={P}>
                <Lead>Then decide how much interface you want to design.</Lead> Hooks give you data and leave every screen to you. Patterns and runtimes give you a chat. Generative UI lets the model draw the
                answer. Finished pieces give you the screens around the chat that take longest to get right.
              </p>
              <p className={P}>
                <Lead>Agents that act need a yes first.</Lead> If yours refunds, sends or deletes, the approval is the screen that matters most. The{' '}
                <Link href="/guides/human-in-the-loop-approvals" className={A}>
                  human-in-the-loop guide
                </Link>{' '}
                compares the components that ask before a tool runs, and{' '}
                <Link href="/guides/ai-agent-approval-ui" className={A}>
                  AI agent approval UI
                </Link>{' '}
                covers what the request should say. For a plain AI chat rather than an agent, see{' '}
                <Link href="/guides/ai-elements-alternatives" className={A}>
                  AI chat UI libraries compared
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
                  1. <Out href="https://docs.copilotkit.ai">CopilotKit docs</Out>, <Out href="https://www.copilotkit.ai/pricing">CopilotKit pricing</Out> and{' '}
                  <Out href="https://github.com/CopilotKit/CopilotKit">CopilotKit/CopilotKit</Out>.
                </li>
                <li>
                  2. <Out href="https://www.assistant-ui.com/docs">assistant-ui docs</Out>, <Out href="https://www.assistant-ui.com/pricing">assistant-ui pricing</Out> and{' '}
                  <Out href="https://github.com/assistant-ui/assistant-ui">assistant-ui/assistant-ui</Out>.
                </li>
                <li>
                  3. <Out href="https://ui.shadcn.com/docs/ai-elements">shadcn/ui AI Elements</Out>.
                </li>
                <li>
                  4. <Out href="https://www.npmjs.com/package/@langchain/react">@langchain/react README</Out> and{' '}
                  <Out href="https://github.com/langchain-ai/agent-chat-ui">langchain-ai/agent-chat-ui</Out>.
                </li>
                <li>
                  5. <Out href="https://developers.openai.com/api/docs/guides/chatkit">OpenAI ChatKit guide</Out> and <Out href="https://github.com/openai/chatkit-js">openai/chatkit-js</Out>.
                </li>
                <li>
                  6. <Out href="https://www.thesys.dev/pricing">Thesys pricing</Out>.
                </li>
                <li>
                  7. <Out href="https://github.com/tambo-ai/tambo">tambo-ai/tambo</Out>, <Out href="https://github.com/Chainlit/chainlit">Chainlit/chainlit</Out> and{' '}
                  <Out href="https://github.com/ag-ui-protocol/ag-ui">ag-ui-protocol/ag-ui</Out>.
                </li>
                <li>All checked {CHECKED}. Prices change; the library’s own page wins if it disagrees with this one.</li>
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
