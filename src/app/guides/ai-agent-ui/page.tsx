import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { codeToHtml } from 'shiki'
import { guide } from '@/catalog/guides'
import { isProComponent } from '@/catalog/pro'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import type { Tone } from '@/site/home/lights'
import { AgentsPanel } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'
import { Snippet } from '../human-in-the-loop-approvals/Snippet'
import { Plate } from './Plate'
import { SOURCES, STATUS, TOOLS, USAGE } from './code'

/* The flagship for "ai agent ui". Page 1 is pattern articles that describe screens in words and screenshots; this one
   answers the same question with each pattern working on the page, so a founder can press it before reading about it.
   One section per thing a person needs from an agent, each in the same order: the job, the usual mistake, the piece live,
   and the AI SDK lines that feed it. Detent is the examples, not the pitch. */

const PATH = '/guides/ai-agent-ui'
const G = guide(PATH)
const TITLE = G.title
const LEDE =
  'An AI agent UI is the interface around an agent that does work for someone: where they start it, see what it is doing, say yes before it acts, check what it changed, see where its answer came from and what it cost. These are the eight patterns that make one work, each with a live example.'
const DESC = G.description

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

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
  about: [{ '@type': 'Thing', name: 'AI agent user interface' }],
})

type Pattern = { id: string; n: number; title: string; piece: string; name: string; tone: Tone; h?: string; job: ReactNode; mistake: ReactNode; code?: string; after?: ReactNode }

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

const Code = ({ children }: { children: ReactNode }) => <code className="rounded-[4px] bg-surface-2 px-1 py-px font-mono text-[14px] [overflow-wrap:anywhere]">{children}</code>
const Lead = ({ children }: { children: ReactNode }) => <span className="font-medium text-ink">{children}</span>
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className={A} target="_blank" rel="noreferrer">
    {children}
  </a>
)
const Note = ({ n }: { n: number }) => (
  <sup className="ml-px">
    <a href={`#note-${n}`} id={`ref-${n}`} className="ring-focus rounded-[4px] px-px text-[12px] text-ink-3 transition-colors duration-150 hover:text-ink">
      {n}
    </a>
  </sup>
)

const PATTERNS: Pattern[] = [
  {
    id: 'start',
    n: 1,
    title: 'Start the work',
    piece: 'prompt-tray',
    name: 'Prompt tray',
    tone: 'blue',
    h: 'h-[360px]',
    job: (
      <>
        The prompt is where every run begins, so it carries more than text: the files to work from, a mode such as Plan or Ask, and switches like web search or extended thinking. Files sit as pills above
        the words, so it’s clear what the agent will read. Once it starts, Send becomes Stop, so a run that went the wrong way can be stopped in one press.
      </>
    ),
    mistake: <>A bare text box with files and modes hidden in menus. People can’t tell what the agent will read or how hard it will work until the run is over, and there’s no way to stop it halfway.</>,
  },
  {
    id: 'status',
    n: 2,
    title: 'Show what it’s doing right now',
    piece: 'agent-status',
    name: 'Agent status',
    tone: 'violet',
    h: 'h-[300px]',
    job: (
      <>
        Five states cover almost every agent: idle, working, needs you, blocked and done. Each needs one look to read, from across the room, in a sidebar or on a list of fifty runs. Colour is for status
        only: blue working, amber needs a person, green done.
      </>
    ),
    mistake: <>A spinner for everything. “Working” and “waiting for you” look the same, so the agent sits for an hour on a question nobody saw.</>,
    code: STATUS,
    after: (
      <>
        The AI SDK already knows most of this: <Code>useChat</Code>’s <Code>status</Code> says whether a reply is streaming, and a tool part in <Code>approval-requested</Code> means the agent is waiting on
        a person.
        <Note n={2} />
      </>
    ),
  },
  {
    id: 'run',
    n: 3,
    title: 'Show the run, result first',
    piece: 'trace',
    name: 'Run waterfall',
    tone: 'blue',
    h: 'h-[440px]',
    job: (
      <>
        Lead with what the agent produced, then fold the process into one line that opens: “Worked for 12 sec”. Opened, each step sits on a shared time scale, so where the time went is visible at a glance:
        which call was slow, which one failed and was retried.
      </>
    ),
    mistake: <>Every thought and log line streamed into the chat. The answer gets buried under the work, and nobody can find the step that broke.</>,
  },
  {
    id: 'tools',
    n: 4,
    title: 'Make tool calls one line each',
    piece: 'tool-call',
    name: 'Tool call',
    tone: 'violet',
    h: 'h-[340px]',
    job: (
      <>
        Each time the agent uses a tool, show one line: which app, what it did, live while it runs. What was sent and what came back stay folded until someone asks. That keeps a run with twenty calls
        readable, and still lets a developer check the exact input.
      </>
    ),
    mistake: <>Raw JSON in the chat. It looks thorough, but nobody reads it, and the one failed call hides between the twenty that worked.</>,
    code: TOOLS,
    after: (
      <>
        Every tool call arrives as a message part with a state, from <Code>input-streaming</Code> to <Code>output-available</Code> or <Code>output-error</Code>, so the line can change as the call does.
        <Note n={3} /> Every state, slow calls, failures and long runs are in{' '}
        <Link href="/guides/ai-tool-call-ui" className={A}>
          AI tool call UI
        </Link>
        .
      </>
    ),
  },
  {
    id: 'approve',
    n: 5,
    title: 'Ask before it acts',
    piece: 'approval',
    name: 'Approval tray',
    tone: 'amber',
    h: 'h-[460px]',
    job: (
      <>
        An agent that refunds, sends, deletes or spends should stop and ask first, in the place the person already looks. The request names the action with its number (“Refund $86.00”, not “Confirm
        action”), shows only the inputs that matter, and says why it needs a yes. Friction matches risk: money takes a second press, low-risk writes take one.
      </>
    ),
    mistake: <>One “Are you sure?” dialog for everything. People learn to press yes without reading, which is worse than no approval at all.</>,
    after: (
      <>
        With the AI SDK, the route marks which tools need a person and the chat answers the request. The whole pattern, with a demo, is in{' '}
        <Link href="/guides/human-in-the-loop-approvals" className={A}>
          Human-in-the-loop approvals
        </Link>
        .
      </>
    ),
  },
  {
    id: 'review',
    n: 6,
    title: 'Let people review what it changed',
    piece: 'diff',
    name: 'Diff review',
    tone: 'blue',
    h: 'h-[480px]',
    job: (
      <>
        Whatever an agent writes, code, a policy or extracted fields, a person should be able to check it piece by piece and take or reject each part. Review is faster than redoing, so this is where an
        agent earns its keep. Press A to accept a change and R to reject it.
      </>
    ),
    mistake: <>All or nothing. One wrong line means throwing away the ninety right ones, so people stop letting the agent write.</>,
    after: (
      <>
        Comparing diff libraries for this? See{' '}
        <Link href="/guides/react-diff-viewer" className={A}>
          React diff viewers compared
        </Link>
        .
      </>
    ),
  },
  {
    id: 'sources',
    n: 7,
    title: 'Show where the answer came from',
    piece: 'citation',
    name: 'Citation',
    tone: 'violet',
    h: 'h-[340px]',
    job: (
      <>
        An answer people act on needs its sources next to the claim they support, not in a list at the bottom. A small mark after the sentence, which opens to the passage it came from, lets someone check
        the one claim they doubt without reading everything.
      </>
    ),
    mistake: <>A “Sources” list under the reply. Nobody can tell which source backs which sentence, so nobody checks.</>,
    code: SOURCES,
    after: (
      <>
        Turn on <Code>sendSources</Code> on the route and each source arrives as a <Code>source-url</Code> part on the message.
        <Note n={4} />
      </>
    ),
  },
  {
    id: 'cost',
    n: 8,
    title: 'Show what it spent',
    piece: 'cost-ticker',
    name: 'Cost ticker',
    tone: 'amber',
    h: 'h-[340px]',
    job: (
      <>
        Agents spend money on every call, and a long run can cost more than the task is worth. Show the running cost while it works, in money rather than tokens, and a budget it can’t pass without asking.
        Small calls go through on their own; only the big ones wait.
      </>
    ),
    mistake: <>Cost only on a billing page, a month later. By then the runaway loop has already spent it.</>,
    code: USAGE,
    after: (
      <>
        The run’s token use can ride along on the message as metadata, so the meter updates when the reply ends.
        <Note n={5} /> In AI SDK 7, <Code>usage</Code> counts every step of the run; see{' '}
        <Link href="/guides/ai-sdk-7-migration" className={A}>
          the AI SDK 7 migration guide
        </Link>{' '}
        if your numbers jumped.
      </>
    ),
  },
]

const SECTIONS = [
  { id: 'what', name: 'What an agent UI is' },
  ...PATTERNS.map((p) => ({ id: p.id, name: p.title })),
  { id: 'together', name: 'Putting it together' },
  { id: 'faq', name: 'Questions' },
  { id: 'notes', name: 'Notes' },
]

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'What is an AI agent UI?',
    a: 'An AI agent UI is the interface around an AI agent that does work for someone. It covers how they start the agent, see what it is doing, approve risky actions, review what it changed, check its sources and see what it cost. A chat box is usually one part of it, not all of it.',
  },
  {
    q: 'How is an AI agent UI different from a chatbot UI?',
    a: 'A chatbot answers; an agent acts. Once an agent can refund, send, delete or change code, the interface needs things a chatbot doesn’t: a clear status, a view of each tool call, an approval step before risky actions, a way to review changes, and limits on spend.',
  },
  {
    q: 'What should an AI agent dashboard show?',
    a: 'For each agent: what it is doing now, what is waiting on a person, what it did recently and whether it worked, and what it has spent against its budget. The item that needs a person should stand out, since that is what the dashboard is for.',
  },
  {
    q: 'How do I build an AI agent UI with the Vercel AI SDK?',
    a: 'useChat gives you the messages and a status, tool calls arrive as message parts with a state, toolApproval on the route makes a tool wait for a person, sendSources adds source parts, and messageMetadata can carry token usage. Each pattern in this guide maps to one of those.',
  },
  {
    q: 'Are there React components for AI agent interfaces?',
    a: 'Yes. Detent has a React component for each pattern in this guide, installed with the shadcn CLI as source you own: the prompt tray, agent status, tool call, citation and diff review are free under MIT, and the run waterfall, approval tray and cost ticker are Pro. assistant-ui, CopilotKit and shadcn/ui’s AI patterns cover the chat side.',
  },
]

const NOTES: { href: string; name: string }[] = [
  { href: 'https://www.smashingmagazine.com/2025/07/design-patterns-ai-interfaces/', name: 'Smashing Magazine, Design Patterns For AI Interfaces' },
  { href: 'https://ai-sdk.dev/docs/reference/ai-sdk-ui/use-chat', name: 'AI SDK, useChat reference (status)' },
  { href: 'https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-tool-usage', name: 'AI SDK, Chatbot tool usage (tool part states and approval)' },
  { href: 'https://ai-sdk.dev/docs/ai-sdk-ui/chatbot#sources', name: 'AI SDK, Chatbot: sources' },
  { href: 'https://ai-sdk.dev/docs/ai-sdk-ui/message-metadata', name: 'AI SDK, Message metadata' },
]

async function paint(code: string) {
  'use cache'
  return codeToHtml(code.replace(/^\/\/ \S+\n/, ''), { lang: 'tsx', themes: { light: 'github-light', dark: 'github-dark-default' }, defaultColor: false })
}

function Section({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} id={id} className="mt-28 scroll-mt-28">
      {kicker && <p className="text-[14px] text-ink-3">{kicker}</p>}
      <h2 id={`${id}-title`} className={`${kicker ? 'mt-1' : ''} text-[clamp(24px,2.2vw,30px)] font-medium leading-[1.3] tracking-[-0.02em] text-ink`}>
        {title}
      </h2>
      <div className="mt-2">{children}</div>
    </section>
  )
}

export default async function GuideAgentUi() {
  const painted = await Promise.all(PATTERNS.map((p) => (p.code ? paint(p.code) : Promise.resolve(''))))
  return (
    <SitePage>
      <JsonLd data={crumbs([['Guides', '/guides'], [TITLE, PATH]])} />
      <JsonLd data={articleGraph()} />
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
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">
              What a person needs from an agent that does real work, one pattern at a time. Every example on this page runs, so press it.
            </p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[460px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)] sm:w-[38%]">
              <AgentsPanel />
            </div>
          </figure>

          <div className="mx-auto mt-24 max-w-[676px] sm:mt-32">
            <p className={`${P} mt-0`}>
              <Lead>Short answer:</Lead> {LEDE}
            </p>
          </div>

          <div className="mx-auto max-w-[676px]">
            <Section id="what" title="What an AI agent UI is">
              <p className={P}>
                A chatbot answers. An agent acts: it looks things up, calls tools, writes code, refunds orders, sends email. Once software acts for someone, the interface has a different job. It has to make
                the work visible, keep the person in charge of what matters, and make the result easy to check.
              </p>
              <p className={P}>
                That is why agent products drift away from a single chat box. Chat stays as the place to ask, and the rest of the screen shows the task: its state, its steps, the decisions waiting, the
                changes to review.
                <Note n={1} /> The eight patterns below are the parts that show up again and again, in the order a person meets them during a run.
              </p>
              <ol className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {PATTERNS.map((p) => (
                  <li key={p.id}>
                    <a href={`#${p.id}`} className="ring-focus group flex items-baseline gap-4 rounded-[4px] py-2.5 text-[15px] text-ink transition-colors duration-150 hover:text-ink-2">
                      <span className="w-5 shrink-0 text-[13px] tabular-nums text-ink-3">{p.n}</span>
                      <span className="flex-1">{p.title}</span>
                      <span className="text-[13px] text-ink-3">{isProComponent(p.piece) ? 'Pro example' : 'Free example'}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </Section>

            {PATTERNS.map((p, i) => (
              <Section key={p.id} id={p.id} kicker={`Pattern ${p.n}`} title={p.title}>
                <p className={P}>{p.job}</p>
                <Plate id={p.piece} name={p.name} pro={isProComponent(p.piece)} tone={p.tone} h={p.h} />
                <p className={P}>
                  <Lead>The usual mistake:</Lead> {p.mistake}
                </p>
                {p.code && <Snippet code={p.code} html={painted[i]} />}
                {p.after && <p className={P}>{p.after}</p>}
              </Section>
            ))}

            <Section id="together" title="Putting it together">
              <p className={P}>
                No product needs all eight on one screen. A support agent’s admin puts status and approvals first, because operators spend their day answering “can it refund this?”. A coding agent puts the
                run and the diff first, because review is the work. A research agent leads with sources.
              </p>
              <p className={P}>
                <Lead>Start from the decision a person makes most often,</Lead> give it the best spot on the screen, and fold everything else one click away. Then check each state, not just the happy path:
                streaming, waiting, failed, denied, out of budget. Most agent UIs look right while idle and break mid-run.
              </p>
              <p className={P}>
                If you are building this in React, the{' '}
                <Link href="/ai-agent-ui" className={A}>
                  AI agent UI components
                </Link>{' '}
                page lists every Detent piece by pattern, including whole screens such as the{' '}
                <Link href="/blocks/agent-chat" className={A}>
                  Agent chat
                </Link>{' '}
                with tool approvals, the{' '}
                <Link href="/blocks/support-inbox" className={A}>
                  Support inbox
                </Link>{' '}
                and the{' '}
                <Link href="/blocks/agent-dashboard" className={A}>
                  AI agent dashboard
                </Link>{' '}
                for the agents you run in production. For the chat side on its own, see{' '}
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
                {NOTES.map((n, i) => (
                  <li key={n.href} id={`note-${i + 1}`} className="scroll-mt-28">
                    {i + 1}. <Out href={n.href}>{n.name}</Out>. Checked Dec 14, 2026.{' '}
                    <a href={`#ref-${i + 1}`} className={A} aria-label="Back to the text">
                      ↩
                    </a>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-[14px] leading-[24px] text-ink-3">The code samples were typechecked against ai 7.0.153 and @ai-sdk/react 4.0.157.</p>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
