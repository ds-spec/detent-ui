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
import { Rail } from '../human-in-the-loop-approvals/Rail'
import { Snippet } from '../human-in-the-loop-approvals/Snippet'
import { Plate } from '../ai-agent-ui/Plate'
import { LIST, PART, STATE } from './code'
import { TryToolCalls } from './Try'

/* For "ai tool call ui" / "tool call components react": how to show the tools an agent calls, state by state. The broad
   set of agent patterns lives in /guides/ai-agent-ui (which gives tool calls one section) and the approval step in
   /guides/ai-agent-approval-ui, so this page goes deep on the call itself and links to both for the rest. Every AI SDK
   claim is checked against ai 7.0.153's types and the docs in NOTES. */

const PATH = '/guides/ai-tool-call-ui'
const G = guide(PATH)
const TITLE = G.title
const LEDE =
  'A tool call UI shows each action an AI agent takes as it happens: which tool, what it is doing, whether it worked and how long it took. Draw every call as one short line that changes with its state, keep what went in and came out folded until someone asks, make failures say what did not happen, and give a run with many calls a timeline instead of a wall of cards.'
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
  about: [{ '@type': 'Thing', name: 'Tool calling in AI agent interfaces' }],
})

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

const Lead = ({ children }: { children: ReactNode }) => <span className="font-medium text-ink">{children}</span>
const Code = ({ children }: { children: ReactNode }) => <code className="rounded-[4px] bg-surface-2 px-1 py-px font-mono text-[14px] [overflow-wrap:anywhere]">{children}</code>
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className={A} target="_blank" rel="noreferrer">
    {children}
  </a>
)
const Ref = ({ n }: { n: number }) => (
  <sup className="ml-px">
    <a href={`#note-${n}`} id={`ref-${n}`} className="ring-focus rounded-[4px] px-px text-[12px] text-ink-3 transition-colors duration-150 hover:text-ink">
      {n}
    </a>
  </sup>
)

/* The seven states of an AI SDK tool part (UIToolInvocation in ai 7.0.153) and what the person should see in each. */
const STATES: { state: string; means: string; show: string }[] = [
  { state: 'input-streaming', means: 'The model is still writing the call’s input', show: 'The line, already named: “Searching issues…”' },
  { state: 'input-available', means: 'The input is complete and the tool is running', show: 'The same line with a live timer' },
  { state: 'approval-requested', means: 'The tool waits for a person before it runs', show: 'An approval request, in place' },
  { state: 'approval-responded', means: 'The person answered; the run carries on', show: 'Back to running, or the denial' },
  { state: 'output-available', means: 'The tool returned a result', show: 'The verb in the past, with the result: “Created WEB-418”' },
  { state: 'output-error', means: 'The tool failed', show: 'What didn’t happen, why, and a retry' },
  { state: 'output-denied', means: 'A person said no', show: 'A quiet “Not run” with their reason' },
]

const FAQ = [
  {
    q: 'What is a tool call UI?',
    a: 'It is the part of an AI agent’s interface that shows the actions the agent takes: searching, querying a database, creating an issue, sending an email. Each call appears as it happens, with the tool’s name, what it is doing, its state, how long it took, and on request what was sent and what came back.',
  },
  {
    q: 'How do I show tool calls with the Vercel AI SDK?',
    a: 'Tool calls arrive in useChat’s messages as parts. isToolUIPart tells you a part is a tool call (including dynamic-tool parts from MCP servers), getToolName gives its name, and its state moves from input-streaming and input-available to output-available or output-error, with approval-requested, approval-responded and output-denied when a person has to say yes first. Render one line per part, in the order the parts arrive.',
  },
  {
    q: 'Should a tool call show its raw input and output?',
    a: 'Not by default. Most people want the sentence (“Created issue WEB-418”), not the JSON. Keep the input and output folded under the line, show only the fields that explain the result, and let people copy them when they need to debug.',
  },
  {
    q: 'How should an agent show a failed tool call?',
    a: 'Say what did not happen and why, in words (“Couldn’t create the issue: Linear rate limited the request. Nothing was created.”), keep it on the same line so the run still reads in order, and offer a retry when trying again is safe. Never turn a failure into a silent grey line.',
  },
  {
    q: 'How do I show many tool calls in one agent run?',
    a: 'Keep each call to one line so twenty calls stay readable, group calls that ran together, and once runs get long, add a timeline that shows where the time went: which calls were slow, which waited on a person, which were retried. A run waterfall does that on one shared time scale.',
  },
]

const NOTES: { href: string; name: string; checked: string }[] = [
  { href: 'https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-tool-usage', name: 'AI SDK, Chatbot tool usage (tool parts, states, dynamic tools)', checked: 'Dec 22, 2026' },
  { href: 'https://www.nngroup.com/articles/ten-usability-heuristics/', name: 'Jakob Nielsen, 10 usability heuristics (#1, visibility of system status)', checked: 'Dec 22, 2026' },
  { href: 'https://www.nngroup.com/articles/response-times-3-important-limits/', name: 'Jakob Nielsen, Response times: the 3 important limits', checked: 'Dec 22, 2026' },
  { href: 'https://ai-sdk.dev/docs/ai-sdk-core/mcp-tools', name: 'AI SDK, MCP tools', checked: 'Dec 22, 2026' },
  { href: 'https://ai-sdk.dev/docs/ai-sdk-core/tools-and-tool-calling', name: 'AI SDK, Tools and tool calling (preliminary tool results)', checked: 'Dec 22, 2026' },
]

const SECTIONS = [
  { id: 'states', name: 'Seven states, four looks' },
  { id: 'line', name: 'One line per call' },
  { id: 'details', name: 'What went in and out' },
  { id: 'slow', name: 'Slow calls' },
  { id: 'errors', name: 'Failures' },
  { id: 'many', name: 'Many calls in a run' },
  { id: 'asking', name: 'Calls that wait on you' },
  { id: 'mcp', name: 'MCP and provider tools' },
  { id: 'code', name: 'The code' },
  { id: 'build', name: 'Building it in React' },
  { id: 'faq', name: 'Questions' },
  { id: 'notes', name: 'Notes' },
]

async function paint(code: string) {
  'use cache'
  return codeToHtml(code.replace(/^\/\/ \S+\n/, ''), { lang: 'tsx', themes: { light: 'github-light', dark: 'github-dark-default' }, defaultColor: false })
}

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

function Live({ id, name, tone }: { id: string; name: string; tone: Tone }) {
  return <Plate id={id} name={name} pro={isProComponent(id)} tone={tone} h="h-[460px]" />
}

export default async function GuideToolCallUi() {
  const [state, part, list] = await Promise.all([paint(STATE), paint(PART), paint(LIST)])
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
              <span className="ml-3">{G.topic}</span>
            </p>
            <h1 className="mx-auto mt-6 max-w-[860px] text-balance text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">{TITLE}</h1>
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">
              How to show the tools an AI agent calls: every state from streaming input to error, slow calls, retries, and runs with twenty calls in them.
            </p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-14 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[440px]">
              <TryToolCalls />
            </div>
          </figure>

          <div className="mx-auto mt-24 max-w-[676px] sm:mt-32">
            <p className={`${P} mt-0`}>
              <Lead>Short answer:</Lead> {LEDE}
            </p>
            <p className={P}>
              The run above is drawn with two free components. This guide covers the call itself; for the rest of an agent’s interface see{' '}
              <Link href="/guides/ai-agent-ui" className={A}>
                AI agent UI patterns
              </Link>
              , and for the step where a person says yes see{' '}
              <Link href="/guides/ai-agent-approval-ui" className={A}>
                AI agent approval UI
              </Link>
              .
            </p>
          </div>

          <div className="mx-auto max-w-[676px]">
            <Section id="states" title="Seven states, four looks">
              <p className={P}>
                With the Vercel AI SDK, every tool call reaches the chat as a message part with a <Code>state</Code>. AI SDK 7 has seven of them.
                <Ref n={1} /> The person needs fewer: is it running, did it work, did it fail, is it waiting on me.
              </p>
              <div className="mt-7 overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-[14px] leading-[22px]">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-ink-3">
                      <th scope="col" className="py-2.5 pr-4 font-normal">State</th>
                      <th scope="col" className="py-2.5 pr-4 font-normal">What it means</th>
                      <th scope="col" className="py-2.5 font-normal">What the person sees</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STATES.map((s) => (
                      <tr key={s.state} className="border-b border-[var(--line)] align-top">
                        <th scope="row" className="py-2.5 pr-4 font-mono text-[13px] font-normal text-ink">{s.state}</th>
                        <td className="py-2.5 pr-4 text-ink-2">{s.means}</td>
                        <td className="py-2.5 text-ink-2">{s.show}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={P}>Fold them once, in one function, so every screen that shows a call agrees on what it looks like:</p>
              <Snippet code={STATE} html={state} />
            </Section>

            <Section id="line" title="One line per call">
              <p className={P}>
                A call is a sentence, not a card: the app’s mark, a verb, and what it acted on. “Searching issues” shimmers while it runs and becomes “Searched issues” when it lands, on the same line,
                so nothing below it jumps. Name the line as soon as the call starts, during <Code>input-streaming</Code>, because a blank spinner tells the person nothing. Jakob Nielsen’s first
                usability heuristic is exactly this: keep people informed about what is going on, at the moment it happens.
                <Ref n={2} />
              </p>
              <p className={P}>
                <Lead>Write the verbs yourself.</Lead> The tool’s function name (<Code>createIssue</Code>) is for the model. Map each tool to the words a person would use, with the running and done form,
                and fall back to the name only for tools you didn’t expect, like ones an MCP server adds later.
              </p>
            </Section>

            <Section id="details" title="What went in and what came out">
              <p className={P}>
                The input and output matter when something looks wrong, and almost never otherwise. Keep them folded under the line, open on click, and show them as a few labelled fields (repo,
                query, rows) rather than raw JSON. Pick the fields that explain the result: the issue number that was created, the row count that came back. Let people copy the lot when they need to
                file a bug.
              </p>
              <p className={P}>
                Open a line in the demo above to see this: the Postgres call shows the table and filter it used, and the 1,204 rows and 37 failures it found.
              </p>
            </Section>

            <Section id="slow" title="Slow calls">
              <p className={P}>
                Nielsen’s response-time limits still hold: about a second before people notice the wait, about ten before they lose focus and want to know how long is left.
                <Ref n={3} /> Tool calls cross both. Show a live timer once a call runs, and give each tool a <Lead>typical</Lead> time, so the line can say when this call is slower than usual instead of
                leaving people to guess whether it hung. In the demo the Postgres query takes 2.5 seconds against a usual 0.9, and its timer turns amber.
              </p>
            </Section>

            <Section id="errors" title="Failures say what didn’t happen">
              <p className={P}>
                An <Code>output-error</Code> part carries an <Code>errorText</Code>. Don’t print it raw and don’t hide it. Say, on the same line, what the agent failed to do and whether anything changed:
                “Couldn’t create issue. Linear returned 429: rate limited. Nothing was created.” The last sentence is the one people need most, because a half-done action is worse than a failed one.
              </p>
              <p className={P}>
                <Lead>Offer a retry only when retrying is safe.</Lead> Reads and idempotent writes can have a button; a payment or a sent email should go back to the agent or a person instead. Keep the failed try
                and its retry together, so the run still reads in order. Press Try again in the demo to see the issue land on the second attempt.
              </p>
            </Section>

            <Section id="many" title="Many calls in one run">
              <p className={P}>
                One line per call keeps a run with twenty calls readable, but past a handful the question changes from “what did it do” to “where did the time go”. That is a timeline: every step on a
                shared time scale, slow calls visibly long, retries on the same track as the try they replace, and time spent waiting on a person marked as such.
              </p>
              <Live id="trace" name="Run waterfall" tone="violet" />
              <p className={P}>
                Render calls in the order their parts arrive in the message, between the text around them, rather than collecting them in a panel. Calls the model makes at the same time arrive close
                together and can sit as a small group under one heading.
              </p>
            </Section>

            <Section id="asking" title="Calls that wait on you">
              <p className={P}>
                When a tool is marked for approval on the server, its part stops at <Code>approval-requested</Code> and the line becomes a question: the action as a verb with its number, and buttons to
                approve or deny. If someone denies it, the part ends at <Code>output-denied</Code>; show a quiet “Not run” with their reason, not an error. While a call waits, the agent’s status should
                say so wherever the person is looking.
              </p>
              <Live id="agent-status" name="Agent status" tone="amber" />
              <p className={P}>
                Which calls should ask, and what a request should say, is its own design problem; it is covered in{' '}
                <Link href="/guides/ai-agent-approval-ui" className={A}>
                  AI agent approval UI
                </Link>
                , and the AI SDK wiring with the server checks in{' '}
                <Link href="/guides/human-in-the-loop-approvals" className={A}>
                  Human-in-the-loop approvals
                </Link>
                .
              </p>
            </Section>

            <Section id="mcp" title="MCP and provider tools">
              <p className={P}>
                <Lead>Tools you didn’t write.</Lead> Tools from an MCP server, or any tool whose types aren’t known when you build, arrive as <Code>dynamic-tool</Code> parts with a{' '}
                <Code>toolName</Code> instead of a typed <Code>tool-name</Code> part.
                <Ref n={4} /> <Code>isToolUIPart</Code> and <Code>getToolName</Code> handle both, which is why the code below uses them. Give unknown tools a plain fallback line rather than dropping them:
                an action the person can’t see is the one that surprises them later.
              </p>
              <p className={P}>
                <Lead>Tools the provider ran.</Lead> Some tools, like a model provider’s own web search, run on the provider’s side; their parts are marked <Code>providerExecuted</Code>. Show them like any
                other call. <Lead>Partial results.</Lead> A tool written as an async generator can stream preliminary results before its final one;
                <Ref n={5} /> those parts are <Code>output-available</Code> with <Code>preliminary</Code> set, so keep the line in its running look until the final result lands.
              </p>
            </Section>

            <Section id="code" title="The code">
              <p className={P}>
                One component turns any tool part into a line. It names the tool, hands approvals and denials to their own views, and maps the rest onto the four looks. The samples on this page are checked
                against AI SDK 7.0.153.
              </p>
              <Snippet code={PART} html={part} />
              <p className={P}>Then render it where the call happened, among the message’s other parts:</p>
              <Snippet code={LIST} html={list} />
            </Section>

            <Section id="build" title="Building it in React">
              <p className={P}>
                The demo at the top is built from two free Detent components, the tool call line and agent status, both MIT. Install the tool call (it brings agent status with it) with{' '}
                <Code>npx shadcn add https://detentui.com/r/tool-call</Code>; the source lands in your project, takes your theme, and the <Code>ToolPart</Code> above works with it as written. It shows the
                live timer, the <Code>typical</Code> mark, folded input and output with copy, and the error with a retry.
              </p>
              <p className={P}>
                The run waterfall is in{' '}
                <Link href="/pro" className={A}>
                  Detent Pro
                </Link>
                , with whole screens that already wire tool calls to the AI SDK: the{' '}
                <Link href="/blocks/agent-chat" className={A}>
                  Agent chat
                </Link>
                , where each tool’s line streams into the reply and risky ones ask first, and the{' '}
                <Link href="/ai-coding-agent-ui" className={A}>
                  coding agent screens
                </Link>
                , where file edits end in a diff review.
              </p>
              <p className={P}>
                Comparing libraries first? assistant-ui and CopilotKit render tool calls as part of their chat runtimes; see{' '}
                <Link href="/compare/assistant-ui" className={A}>
                  Detent vs assistant-ui
                </Link>
                ,{' '}
                <Link href="/guides/ai-agent-ui-kits" className={A}>
                  AI agent UI kits compared
                </Link>{' '}
                or the{' '}
                <Link href="/ai-agent-ui" className={A}>
                  AI agent UI components
                </Link>{' '}
                page.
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
                    {i + 1}. <Out href={n.href}>{n.name}</Out>. Checked {n.checked}.{' '}
                    <a href={`#ref-${i + 1}`} className={A} aria-label="Back to the text">
                      ↩
                    </a>
                  </li>
                ))}
                <li>The seven states are the UIToolInvocation union in the ai package’s type definitions, version 7.0.153.</li>
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
