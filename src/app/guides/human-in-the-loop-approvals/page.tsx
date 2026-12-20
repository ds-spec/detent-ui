import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { codeToHtml } from 'shiki'
import { guide } from '@/catalog/guides'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { CLIENT, DETENT, MIGRATE, ROUTE } from './code'
import { Demo } from './Demo'
import { Rail } from './Rail'
import { Snippet } from './Snippet'
import { RunPanel } from '../Art'
import { Wallpaper } from '@/site/blocks/Wallpaper'

/* Laid out after OpenAI's articles: a centred date, a large headline and a short lede, then a wide cover image; one
   676px column of 17px text on a 28px line; figures that break out wider than the text; and a lot of space between
   everything. A small rail of sections sits at the far left on wide screens. */

const PATH = '/guides/human-in-the-loop-approvals'
const G = guide(PATH)
const TITLE = G.title
const LEDE = 'An agent that can refund an order, send an email or delete a record should ask first. With AI SDK 7 that takes three small changes: name the tool in toolApproval on the server, show the request in the chat, and send the answer back.'

/* What shows under the title in search: kept under 155 characters so Google doesn't cut it. */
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
})

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'Which React components show an agent’s tool calls and ask a person to approve them?',
    a: 'assistant-ui has tool approvals, CopilotKit has the useHumanInTheLoop hook, shadcn/ui AI Elements has a Confirmation component, signoff-ui reviews a coding agent’s changes, and Detent has a free Tool call component plus an Agent chat block (Pro) that draws the whole request. All of them still need the server to hold the tool until a person answers.',
  },
  {
    q: 'Is needsApproval deprecated in the AI SDK?',
    a: 'Yes. AI SDK 7 deprecates needsApproval on tool() and dynamicTool(). Existing code still runs, but approval now goes in the toolApproval option of streamText, generateText or ToolLoopAgent.',
  },
  {
    q: 'How do I move from needsApproval to toolApproval?',
    a: 'Take the flag off the tool and name the tool in toolApproval on the call. needsApproval: true becomes toolApproval: { refund: \'user-approval\' }, and a function of the input moves into the same map, returning \'user-approval\' or undefined.',
  },
  {
    q: 'Does the chat code change in AI SDK 7?',
    a: 'No. The tool part still arrives with the state approval-requested, you answer with addToolApprovalResponse and the approval id, and lastAssistantMessageIsCompleteWithApprovalResponses sends the conversation back once every call has an answer.',
  },
  {
    q: 'Can the AI SDK approve or deny a tool call automatically?',
    a: 'Yes. A toolApproval entry can return \'approved\' or \'denied\', with an optional reason. The SDK records the decision as an approval request and response in the stream, so the chat can show it without asking anyone.',
  },
]

const SECTIONS = [
  { id: 'options', name: 'Components that ask' },
  { id: 'mark', name: 'Mark the tool' },
  { id: 'migrate', name: 'Coming from needsApproval' },
  { id: 'ask', name: 'Ask in the chat' },
  { id: 'answer', name: 'Send the answer back' },
  { id: 'request', name: 'What a good request shows' },
  { id: 'screen', name: 'A ready-made screen' },
  { id: 'breaks', name: 'Where it breaks' },
  { id: 'faq', name: 'Questions' },
  { id: 'notes', name: 'Notes' },
]

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

/* Highlighted once and cached: shiki reads the clock, which a prerender can't do directly. The file name line is dropped;
   the frame shows it instead. */
async function paint(code: string) {
  'use cache'
  return codeToHtml(code.replace(/^\/\/ \S+\n/, ''), { lang: 'tsx', themes: { light: 'github-light', dark: 'github-dark-default' }, defaultColor: false })
}

const Code = ({ children }: { children: ReactNode }) => <code className="rounded-[4px] bg-surface-2 px-1 py-px font-mono text-[14px] [overflow-wrap:anywhere]">{children}</code>
const Em = ({ children }: { children: ReactNode }) => <em className="not-italic text-ink">{children}</em>
const Note = ({ n }: { n: number }) => (
  <sup className="ml-px">
    <a href={`#note-${n}`} id={`ref-${n}`} className="ring-focus rounded-[4px] px-px text-[12px] text-ink-3 transition-colors duration-150 hover:text-ink">
      {n}
    </a>
  </sup>
)
const Lead = ({ children }: { children: ReactNode }) => <span className="font-medium text-ink">{children}</span>

/* The React options for the approval step, ours included, each checked on its own docs page on Dec 18, 2026. */
const OPTIONS: { name: string; href: string; piece: string; fit: string; licence: string; ours?: boolean }[] = [
  { name: 'assistant-ui', href: 'https://www.assistant-ui.com/docs/tools/tool-approvals', piece: 'Tool approvals', fit: 'A full chat runtime: the server emits the request and your tool UI renders it.', licence: 'MIT' },
  { name: 'CopilotKit', href: 'https://docs.copilotkit.ai/reference/v2/hooks/useHumanInTheLoop', piece: 'useHumanInTheLoop hook', fit: 'Agents that act inside your app: the hook pauses the agent until the person answers.', licence: 'MIT' },
  { name: 'shadcn/ui AI Elements', href: 'https://ui.shadcn.com/docs/ai-elements/base/confirmation', piece: 'Confirmation component', fit: 'A copy-in yes or no for a tool call, styled like the rest of shadcn/ui.', licence: 'MIT' },
  { name: 'signoff-ui', href: 'https://signoff-ui.vercel.app/', piece: 'Change review and approval', fit: 'Coding agents: review the files an agent changed, hunk by hunk, then approve.', licence: 'MIT' },
  { name: 'Detent', href: '/components/tool-call', piece: 'Tool call (free), Agent chat block (Pro)', fit: 'The request with the amount and the reason, a second press for money, and the run beside the chat, on AI SDK useChat.', licence: 'MIT / Pro', ours: true },
]

function Options() {
  return (
    <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {OPTIONS.map((o) => (
        <li key={o.name} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[1fr_1.6fr]">
          <span>
            {o.ours ? (
              <Link href={o.href} className={`${A} text-[15px] text-ink`}>
                {o.name}
              </Link>
            ) : (
              <a href={o.href} className={`${A} text-[15px] text-ink`} target="_blank" rel="noreferrer">
                {o.name}
              </a>
            )}
            <span className="block text-[13.5px] leading-[22px] text-ink-3">
              <span className="sr-only">: </span>
              {o.piece} · {o.licence}
              <span className="sr-only">. </span>
            </span>
          </span>
          <span className="text-[14.5px] leading-[23px] text-ink-2">{o.fit}</span>
        </li>
      ))}
    </ul>
  )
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

export default async function GuideApprovals() {
  const [route, migrate, client, detent] = await Promise.all([paint(ROUTE), paint(MIGRATE), paint(CLIENT), paint(DETENT)])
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
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">Make an agent ask before it refunds, sends or deletes anything. Three small changes with AI SDK 7, and what a good request shows.</p>
          </header>

          {/* the cover: the guide's product moment, large, on its wallpaper */}
          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="amber" />
            <div className="relative w-full max-w-[620px] drop-shadow-[0_30px_50px_rgb(60_30_0/0.25)] sm:w-[52%]">
              <RunPanel />
            </div>
          </figure>

          <div className="mx-auto mt-24 max-w-[676px] sm:mt-32">
            <p className={`${P} mt-0`}>
              An agent that can refund an order, send an email or delete a record should <Em>ask</Em> first. With AI SDK 7 that takes three small changes: name the tool in <Code>toolApproval</Code> on the server, show the request in the chat, and send the answer back.
            </p>
            <p className={P}>
              <Lead>Short answer:</Lead> the approval itself has to live on the server, whichever library draws it. For the screen, assistant-ui, CopilotKit, shadcn/ui AI Elements, signoff-ui and Detent each have a ready-made piece; <a href="#options" className={A}>the five are compared below</a>. The rest of this guide wires it up with AI SDK 7.
            </p>
            <p className={P}>The demo below is the real thing. Ask about order #4471: the agent looks it up, then the refund stops and waits for you. Money takes a second press, and a no sends it looking for another way.</p>
          </div>

          <figure className="mx-auto mt-20 max-w-[1200px] sm:mt-24">
            <Demo />
          </figure>

          <div className="mx-auto max-w-[676px]">
            <Section id="options" title="React components that ask before a tool runs">
              <p className={P}>
                Each of these shows a waiting tool call and sends back a yes or a no. None of them makes the decision safe on its own: the server has to hold the call, which is what the rest of this guide sets up. We make Detent, so read its row with that in mind.
              </p>
              <Options />
              <p className="mt-4 text-[13.5px] leading-[22px] text-ink-3">Checked on each library’s own docs, Dec 18, 2026.</p>
            </Section>

            <Section id="mark" title="Mark the tool">
              <p className={P}>
                Tools that only read run as usual. The refund is named in <Code>toolApproval</Code> with <Code>{"'user-approval'"}</Code>, so when the model calls it, the stream ends with the call waiting instead of running <Code>execute</Code>. The model can still <Em>propose</Em> the refund; only a person can carry it out. The <Code>reason</Code> travels with the request, so the chat can show why it needs a yes.
              </p>
              <Snippet code={ROUTE} html={route} />
              <p className={P}>
                Pass the tools to <Code>convertToModelMessages</Code> as well, so answered calls go back to the model in the right shape. Each entry can also be a function of the input, for rules like refunds over $50 needing a person.
                <Note n={1} />
              </p>
            </Section>

            <Section id="migrate" title="Coming from needsApproval">
              <p className={P}>
                In AI SDK 6 the flag sat on the tool as <Code>needsApproval</Code>. AI SDK 7 deprecates it: old code still runs, but the decision now lives on the <Code>streamText</Code>, <Code>generateText</Code> or <Code>ToolLoopAgent</Code> call, so the same tool can ask in one place and not in another.
                <Note n={3} /> Upgrading the rest of a chat app from AI SDK 6 or 5? The{' '}
                <Link href="/guides/ai-sdk-7-migration" className={A}>
                  AI SDK 7 migration guide
                </Link>{' '}
                covers the route, useChat and saved chats.
              </p>
              <Snippet code={MIGRATE} html={migrate} />
              <p className={P}>
                <Code>true</Code> becomes <Code>{"'user-approval'"}</Code>, and a function moves into the map unchanged, returning <Code>{"'user-approval'"}</Code> or <Code>undefined</Code>. Nothing changes in the browser: the request still arrives as <Code>approval-requested</Code>.
              </p>
            </Section>

            <Section id="ask" title="Ask in the chat">
              <p className={P}>
                Every tool call arrives as a message part whose type is <Code>tool-</Code> plus the tool’s name. When it needs a person its state is <Code>approval-requested</Code>, and it carries an <Code>approval.id</Code>. Show the request, and answer with that id.
              </p>
              <Snippet code={CLIENT} html={client} />
            </Section>

            <Section id="answer" title="Send the answer back">
              <p className={P}>
                The <Code>sendAutomaticallyWhen</Code> option above resends the conversation once every waiting call has a yes or a no.
                <Note n={2} /> On a yes, the server runs <Code>execute</Code> and the model reads the result, so for anything risky, check on the server who said yes first (see Where it breaks). On a no, the model gets a denied result and should say so plainly.
              </p>
            </Section>

            <Section id="request" title="What a good request shows">
              <p className={P}>The two buttons are the easy part. What makes people trust an agent is what the request says before they press.</p>
              <p className={P}>
                <Lead>The action, with the number.</Lead> “Refund $86.00”, not “Confirm action”. The button repeats it, so the press is the decision.
              </p>
              <p className={P}>
                <Lead>Only the inputs that matter.</Lead> The amount, who it goes to, which order. The person is checking the money and the target, not the JSON.
              </p>
              <p className={P}>
                <Lead>Why it needs a yes.</Lead> One short reason, like “Moves money” or “Sends as you”, so the person knows what to look for.
              </p>
              <p className={P}>
                <Lead>Friction that matches the risk.</Lead> Money and deletes take two presses. Low-risk writes take one.
              </p>
              <p className={P}>
                <Lead>What happens after a no.</Lead> The agent says it stopped and offers the next step: “I haven’t refunded anything. I can open a claim with DHL instead.”
              </p>
              <p className={P}>
                <Lead>A record in the run.</Lead> Who approved what, and when, sits next to the tool call, so the run reads as a history afterwards.
              </p>
              <p className={P}>
                Approval is one of eight things an agent’s interface needs. The rest, from showing its status to showing what it spent, are in{' '}
                <Link href="/guides/ai-agent-ui" className={A}>
                  AI agent UI patterns
                </Link>
                , each with a live example.
              </p>
            </Section>

            <Section id="screen" title="A ready-made screen">
              <p className={P}>
                The demo at the top is Detent’s{' '}
                <Link href="/blocks/agent-chat" className={A}>
                  Agent chat
                </Link>{' '}
                block. It runs on the same <Code>useChat</Code> and the same route, and draws the request, the second press for money and the run beside the chat. You describe each tool once, for example the refund:
              </p>
              <Snippet code={DETENT} html={detent} />
              <p className={P}>
                The keys match the tool names in your route. Agent chat is part of Detent Pro. The free{' '}
                <Link href="/components/diff" className={A}>
                  Diff review
                </Link>{' '}
                does the same ask-first job for code an agent wants to change.
              </p>
              <p className={P}>
                Choosing a library for the rest of the chat? See{' '}
                <Link href="/guides/ai-elements-alternatives" className={A}>
                  AI Elements alternatives
                </Link>
                , eight libraries compared, and{' '}
                <Link href="/guides/ai-elements-deprecated" className={A}>
                  what the AI Elements deprecation means
                </Link>{' '}
                for code you already copied.
              </p>
            </Section>

            <Section id="breaks" title="Where it breaks">
              <p className={P}>
                <Lead>Approve does nothing.</Lead> Without <Code>sendAutomaticallyWhen</Code> the answer is stored but never sent. Add the helper, or call <Code>sendMessage()</Code> yourself.
              </p>
              <p className={P}>
                <Lead>The request never shows.</Lead> The part type is <Code>tool-</Code> plus the tool’s key on the server. Rename the tool in the route and the client stops matching it.
              </p>
              <p className={P}>
                <Lead>A no still runs the tool.</Lead> Only the server decides. Keep <Code>toolApproval</Code> in the route, never as a check in the browser before sending.
              </p>
              <p className={P}>
                <Lead>Anyone can send a yes.</Lead> The approval arrives in the chat history the browser sends, and anyone who can call the route can edit it, so a button press isn’t an authorization. For
                money, deletes or messages to customers, check on the server who is signed in, whether they may approve this action, a stored copy of the pending request, and that the call about to run
                matches it exactly. The{' '}
                <Link href="/guides/ai-agent-approval-ui#enforce" className={A}>
                  approval UI guide
                </Link>{' '}
                lists the four checks.
              </p>
              <p className={P}>
                <Lead>The demo runs in production.</Lead> Blocks that ship a scripted demo should start still. Detent’s default to <Code>autoplay={'{false}'}</Code>, so a real page never presses approve on its own.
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
                <li id="note-1" className="scroll-mt-28">
                  1. Each <Code>toolApproval</Code> entry takes <Code>{"'user-approval'"}</Code>, <Code>{"'approved'"}</Code>, <Code>{"'denied'"}</Code>, an object with a <Code>reason</Code>, or a function of the tool’s input. Pass one function instead of a map to decide every call in one place. Checked against AI SDK 7.0.153.{' '}
                  <a href="#ref-1" className={A} aria-label="Back to the text">
                    ↩
                  </a>
                </li>
                <li id="note-2" className="scroll-mt-28">
                  2. <Code>lastAssistantMessageIsCompleteWithApprovalResponses</Code> ships in the <Code>ai</Code> package. Without it you call <Code>sendMessage()</Code> after the last answer yourself.{' '}
                  <a href="#ref-2" className={A} aria-label="Back to the text">
                    ↩
                  </a>
                </li>
                <li id="note-3" className="scroll-mt-28">
                  3. <a href="https://ai-sdk.dev/docs/migration-guides/migration-guide-7-0" className={A}>AI SDK 7 migration guide</a>, “Migrate Deprecated needsApproval to toolApproval”, and the <a href="https://vercel.com/changelog/ai-sdk-7" className={A}>AI SDK 7 release notes</a> (June 25, 2026).{' '}
                  <a href="#ref-3" className={A} aria-label="Back to the text">
                    ↩
                  </a>
                </li>
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
