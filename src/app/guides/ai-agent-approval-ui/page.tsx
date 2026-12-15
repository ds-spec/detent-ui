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
import { RunPanel } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'
import { Snippet } from '../human-in-the-loop-approvals/Snippet'
import { Plate } from '../ai-agent-ui/Plate'
import { FREE, RISK } from './code'
import { TryApproval } from './Try'
import { buttonLook } from '@/ui/look'

const SHOT_ALT =
  'Agent chat for an order support agent: a prompt box with model picker, and a run panel listing its four tools, with refunds through Stripe and replies on WhatsApp marked "Asks first"'

/* For "ai agent approval ui": how the approval step should look and behave, not how to wire it. The wiring lives in
   /guides/human-in-the-loop-approvals and the whole set of agent patterns in /guides/ai-agent-ui, so this page links to
   both and doesn't repeat them. One section per decision a team makes when it designs approvals, each with a live piece. */

const PATH = '/guides/ai-agent-approval-ui'
const G = guide(PATH)
const TITLE = G.title
const LEDE =
  'An approval step is where an AI agent stops and asks a person before it acts. Good ones ask only when the risk is real, name the action and its number, put the request where the person already looks, and let small, budgeted actions go through on their own. Bad ones ask about everything, and people learn to press yes without reading.'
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
  about: [{ '@type': 'Thing', name: 'Human-in-the-loop approval for AI agents' }],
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

/* What each kind of action should ask for. Said as a rule a team can adopt, not as data. */
const TIERS: { kind: string; example: string; ask: string }[] = [
  { kind: 'Reads', example: 'look up an order, search the docs', ask: 'Never ask. Show it as a quiet line.' },
  { kind: 'Writes you can undo', example: 'tag a ticket, draft a reply', ask: 'Don’t ask. Show it, and offer undo.' },
  { kind: 'Writes that leave the building', example: 'send an email, post a message', ask: 'Ask once, in place, with the text.' },
  { kind: 'Writes you can’t undo', example: 'delete a record, merge to main', ask: 'Ask, and say what will be lost.' },
  { kind: 'Money', example: 'refund, buy, top up', ask: 'Under the budget, let it run. Over it, ask with the amount.' },
]

const FAQ = [
  {
    q: 'What is an AI agent approval UI?',
    a: 'It is the part of an agent’s interface where the agent stops before an action and a person says yes or no. It shows what the agent wants to do, with the numbers that matter and why, and sends the answer back so the run can continue or stop.',
  },
  {
    q: 'Should every tool call need approval?',
    a: 'No. Asking about reads and small, undoable writes trains people to approve without reading. Ask for actions that leave your system, can’t be undone, or move money above a limit, and let the rest run with a visible record and an undo.',
  },
  {
    q: 'How should an AI agent ask before spending money?',
    a: 'Give it a budget and a per-action limit. Anything under the limit goes through and is shown afterwards; anything over it stops with the amount, the payee and the reason, and takes a deliberate second press to approve. Let people allow or block a merchant once instead of answering every time.',
  },
  {
    q: 'What is an approval inbox for AI agents?',
    a: 'A single place that lists every request waiting on a person, across agents and runs, oldest or riskiest first. It matters once several agents work at once and a request in one chat would be missed.',
  },
  {
    q: 'How do I build approvals with the Vercel AI SDK?',
    a: 'In AI SDK 7, name the tool in toolApproval on streamText; the chat receives a tool part in the approval-requested state and answers with addToolApprovalResponse. That answer comes from the browser, so before the tool runs the server should check the signed-in user, whether they may approve it, a stored copy of the request and the exact action. The human-in-the-loop guide on this site walks through the code.',
  },
]

const NOTES: { href: string; name: string }[] = [
  { href: 'https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-tool-usage', name: 'AI SDK, Chatbot tool usage (tool part states and approval)' },
]

const SECTIONS = [
  { id: 'risk', name: 'Ask in proportion to risk' },
  { id: 'request', name: 'What a request shows' },
  { id: 'money', name: 'Spending limits' },
  { id: 'waiting', name: 'Show who is waiting' },
  { id: 'after', name: 'After the answer' },
  { id: 'code', name: 'The rule in code' },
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

export default async function GuideApprovalUi() {
  const [risk, free] = await Promise.all([paint(RISK), paint(FREE)])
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
              When an agent should ask, what the request should say, and how to let small things through without anyone pressing yes.
            </p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="amber" />
            <div className="relative w-full max-w-[460px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)] sm:w-[38%]">
              <RunPanel />
            </div>
          </figure>

          <div className="mx-auto mt-24 max-w-[676px] sm:mt-32">
            <p className={`${P} mt-0`}>
              <Lead>Short answer:</Lead> {LEDE}
            </p>
            <p className={P}>
              This guide is about the design. For the AI SDK wiring, see{' '}
              <Link href="/guides/human-in-the-loop-approvals" className={A}>
                Human-in-the-loop approvals
              </Link>
              ; for the rest of an agent’s interface, see{' '}
              <Link href="/guides/ai-agent-ui" className={A}>
                AI agent UI patterns
              </Link>
              .
            </p>
          </div>

          <div className="mx-auto max-w-[676px]">
            <Section id="risk" title="Ask in proportion to risk">
              <p className={P}>
                The fastest way to ruin approvals is to ask about everything. After the tenth “Allow this action?” people stop reading, and the one request that mattered gets the same reflexive yes.
                Sort the agent’s tools by what goes wrong if it’s a mistake, and ask only where that is costly.
              </p>
              <div className="mt-7 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-[14px] leading-[22px]">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-ink-3">
                      <th scope="col" className="py-2.5 pr-4 font-normal">Action</th>
                      <th scope="col" className="py-2.5 pr-4 font-normal">For example</th>
                      <th scope="col" className="py-2.5 font-normal">What the UI does</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TIERS.map((t) => (
                      <tr key={t.kind} className="border-b border-[var(--line)] align-top">
                        <th scope="row" className="py-2.5 pr-4 font-medium text-ink">{t.kind}</th>
                        <td className="py-2.5 pr-4 text-ink-2">{t.example}</td>
                        <td className="py-2.5 text-ink-2">{t.ask}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={P}>
                Write the tiers down before you design a single screen. They decide which tools need <Code>toolApproval</Code> on the server, how much friction each request carries, and what the
                person sees after the fact.
              </p>
            </Section>

            <Section id="request" title="What a request shows">
              <p className={P}>
                A request has one job: let someone decide in a single read. That means the action as a verb with its number (“Refund $86.40 to Dana Ruiz”, not “Confirm action”), only the inputs that
                change the decision, and one line on why the agent wants to do it. Put it where the person is already looking, in the chat or the run, not in a modal that hides the context they need.
              </p>
              <figure className="relative my-9 grid min-h-[340px] place-items-center overflow-hidden rounded-[12px] px-4 py-14 lg:-mx-28">
                <Wallpaper tone="amber" />
                <div className="relative w-full max-w-[400px]">
                  <TryApproval />
                </div>
                <figcaption className="relative mt-5 text-center text-[13px] leading-5 text-[color-mix(in_oklab,var(--ink)_70%,transparent)]">
                  A UI demo: approve or deny to see each state. Nothing is sent and no refund runs. Built from the free tool call and agent status, both MIT.
                </figcaption>
              </figure>
              <p className={P}>
                <Lead>Match the friction to the tier.</Lead> A sent email takes one press. Money and deletes take a deliberate second step, like holding the button, so a tired yes can’t slip
                through. Deny should be as easy as approve, and saying no should let the person tell the agent why, so the next attempt is better.
              </p>
            </Section>

            <Section id="money" title="Spending limits instead of asking every time">
              <p className={P}>
                For money, a budget does more than a prompt. Set a monthly amount and a per-purchase limit; anything under it goes through and is listed afterwards with the agent’s reason, anything over
                it waits for a person. Let people allow or block a merchant once, so the same question never comes back.
              </p>
              <Live id="agent-wallet" name="Agent wallet" tone="violet" />
              <p className={P}>
                <Lead>Show the budget before it runs out,</Lead> not after. A bar that fills as the month goes on tells the person when the agent will start asking more, and a cost shown next to each
                reply (the{' '}
                <Link href="/components/cost-ticker" className={A}>
                  cost ticker
                </Link>
                ) makes the spend visible while it happens.
              </p>
            </Section>

            <Section id="waiting" title="Show who is waiting on you">
              <p className={P}>
                One agent in one chat can ask inline. Several agents running at once can’t: a request buried in a chat nobody has open waits forever. Give every agent a status a person can read at a
                glance, working, needs you, blocked or done, and collect the waiting requests in one place, oldest or riskiest first. That list is an approval inbox.
              </p>
              <Live id="agent-status" name="Agent status" tone="blue" />
              <p className={P}>
                The status matters on its own: an amber “needs you” on an avatar or in a sidebar row is often the only thing that makes someone open the request at all.
              </p>
            </Section>

            <Section id="after" title="After the answer">
              <p className={P}>
                Approval isn’t the end of the story. Once a tool runs, show what actually happened, in words, with the result: “Refunded $38.00 to Maya Chen”, not a green tick. For actions that ran
                without asking, this line is the person’s only view of them, so it has to be honest about failures too.
              </p>
              <Live id="tool-call" name="Tool call" tone="blue" />
              <p className={P}>
                <Lead>Keep a record.</Lead> Who approved what, when, and what the agent did next belongs in an activity log people can search and, where the action allows it, undo from.
              </p>
            </Section>

            <Section id="code" title="The rule in code">
              <p className={P}>
                With AI SDK 7 the tiers become one map on the server. Reads aren’t listed, so they run. Each listed tool either always waits for a person or decides from its input, like a refund over
                $50.
                <sup className="ml-px">
                  <a href="#note-1" id="ref-1" className="ring-focus rounded-[4px] px-px text-[12px] text-ink-3 transition-colors duration-150 hover:text-ink">
                    1
                  </a>
                </sup>
              </p>
              <Snippet code={RISK} html={risk} />
              <p className={P}>
                The chat then receives each waiting call as a tool part in the <Code>approval-requested</Code> state and answers it with <Code>addToolApprovalResponse</Code>. The full walk-through,
                with the client code and a demo, is in{' '}
                <Link href="/guides/human-in-the-loop-approvals" className={A}>
                  Human-in-the-loop approvals
                </Link>
                .
              </p>
            </Section>

            <Section id="build" title="Building it in React">
              <p className={P}>
                The example above is the free version of this: the waiting refund drawn with agent status and two buttons, then the tool call line once it runs. Install the tool call (it brings agent
                status with it) with <Code>npx shadcn add https://detentui.com/r/tool-call</Code>, then render the refund part like this:
              </p>
              <Snippet code={FREE} html={free} />
              <p id="enforce" className={`${P} scroll-mt-28`}>
                <Lead>A button is not an authorization.</Lead> Pressing Approve only sends an answer. With the tool named in <Code>toolApproval</Code>, the AI SDK holds the tool until a request arrives with an
                approved response, and it matches that response to an approval request, but both come from the chat history the browser sends. Anyone who can call your route can edit that history,
                so it can’t be trusted on its own. Before a risky tool runs, the server needs four things of its own:
              </p>
              <p className={P}>
                <Lead>1. Who is answering.</Lead> The person’s identity from your authenticated session, never from the message body.
              </p>
              <p className={P}>
                <Lead>2. Whether they may approve this.</Lead> A server-side check of their role and limits, such as support agents approving refunds up to $150 and anything larger going to a lead.
              </p>
              <p className={P}>
                <Lead>3. A trusted record of the request.</Lead> When the agent asks, store the pending approval on the server: its id, the tool, the exact input, who may answer and when it expires. When the
                answer comes back, look the request up there instead of trusting the copy in the chat.
              </p>
              <p className={P}>
                <Lead>4. The exact action, checked before it runs.</Lead> Confirm the call about to run matches the stored input (same order, amount and customer), that it hasn’t run already, then run it
                once and record who approved it.
              </p>
              <p className={P}>
                The demo above is only the screen; none of these checks run in it. Moving an existing app to AI SDK 7 first? The{' '}
                <Link href="/guides/ai-sdk-7-migration" className={A}>
                  AI SDK 7 migration guide
                </Link>{' '}
                covers the route and useChat changes.
              </p>
              <p className={P}>
                Every piece on this page is a Detent React component, installed with the shadcn CLI as source you own. Agent status and the tool call line are free under MIT. The agent wallet and cost
                ticker are in{' '}
                <Link href="/pro" className={A}>
                  Detent Pro
                </Link>
                , along with whole screens that already wire them to the AI SDK: the{' '}
                <Link href="/blocks/agent-chat" className={A}>
                  Agent chat
                </Link>{' '}
                with tool approvals and the{' '}
                <Link href="/blocks/support-inbox" className={A}>
                  Support inbox
                </Link>
                , where refunds wait for an operator.
              </p>
              <figure className="my-9 overflow-hidden rounded-[12px] bg-surface shadow-[0_0_0_1px_var(--line)] lg:-mx-28">
                {/* eslint-disable-next-line @next/next/no-img-element -- a pre-sized screenshot served as a static asset, with width, height and lazy loading set */}
                <img src="/media/og/shots/blocks/agent-chat.jpg" alt={SHOT_ALT} width={1380} height={588} loading="lazy" decoding="async" className="block h-auto w-full" />
                <figcaption className="flex items-center gap-4 px-4 pb-3 pt-4">
                  <p className="min-w-0 flex-1 truncate text-[15px] leading-6 tracking-[-0.01em] text-ink">
                    Agent chat<span className="text-ink-3"> · Pro preview · refunds and replies marked “Asks first”</span>
                  </p>
                  <Link href="/blocks/agent-chat" {...buttonLook({ variant: 'secondary', size: 'sm', trail: true, extra: 'shrink-0' })}>
                    Open
                  </Link>
                </figcaption>
              </figure>
              <p className={P}>
                Comparing libraries first? See the{' '}
                <Link href="/ai-agent-ui" className={A}>
                  AI agent UI components
                </Link>{' '}
                page, or{' '}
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
                    {i + 1}. <Out href={n.href}>{n.name}</Out>. Checked Dec 15, 2026.{' '}
                    <a href={`#ref-${i + 1}`} className={A} aria-label="Back to the text">
                      ↩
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
