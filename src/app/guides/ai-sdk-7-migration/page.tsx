import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { codeToHtml } from 'shiki'
import { guide } from '@/catalog/guides'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { VersionsPanel } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'
import { Snippet } from '../human-in-the-loop-approvals/Snippet'
import { CLIENT, FROM5, FROM5_CMD, INSTALL, ROUTE6, ROUTE7, SAVED } from './code'

/* Same layout as the other guides. People land here with a deadline (AI SDK 5 support ends Dec 31, 2026) and a chat app
   to keep working, so it covers the route and useChat only, in the order the upgrade happens, and every claim links to
   Vercel's own docs. Detent appears once, at the end. */

const PATH = '/guides/ai-sdk-7-migration'
const G = guide(PATH)
const TITLE = G.title
const LEDE =
  'How to upgrade a chat app built on the AI SDK to version 7: the route changes, what stays the same in useChat, saved chats with system messages, usage numbers that now count every step, and the extra hop from AI SDK 5.'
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

const SECTIONS = [
  { id: 'ai-sdk-5-end-of-support', name: 'AI SDK 5 end of support' },
  { id: 'versions', name: 'Which version you’re on' },
  { id: 'before', name: 'Before you start' },
  { id: 'upgrade', name: 'Upgrade and run the codemods' },
  { id: 'route', name: 'The chat route' },
  { id: 'saved', name: 'Saved chats' },
  { id: 'usage', name: 'Usage and cost numbers' },
  { id: 'client', name: 'useChat and the client' },
  { id: 'from5', name: 'Coming from AI SDK 5' },
  { id: 'check', name: 'What to check after' },
  { id: 'faq', name: 'Questions' },
  { id: 'notes', name: 'Notes' },
]

/* Each change a chat route meets, old name to new. Old names marked "still works" are deprecated aliases in 7. */
const RENAMES: { from: string; to: string; old: 'works' | 'removed' }[] = [
  { from: 'system', to: 'instructions', old: 'works' },
  { from: 'stepCountIs()', to: 'isStepCount()', old: 'works' },
  { from: 'onFinish (streamText)', to: 'onEnd', old: 'works' },
  { from: 'onStepFinish', to: 'onStepEnd', old: 'works' },
  { from: 'result.fullStream', to: 'result.stream', old: 'works' },
  { from: 'result.toUIMessageStreamResponse()', to: 'createUIMessageStreamResponse() + toUIMessageStream()', old: 'works' },
  { from: 'tool({ needsApproval })', to: 'streamText({ toolApproval })', old: 'works' },
  { from: 'experimental_telemetry', to: 'telemetry', old: 'works' },
  { from: 'isToolOrDynamicToolUIPart()', to: 'isToolUIPart()', old: 'removed' },
  { from: 'experimental_output', to: 'output', old: 'removed' },
]

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'When does AI SDK 5 support end?',
    a: 'At the end of 2026. Vercel gives each major one year of full support, then six months of critical security fixes. AI SDK 6 support ends on June 1, 2027.',
  },
  {
    q: 'What happens when AI SDK 5 support ends?',
    a: 'Your app keeps working: nothing is switched off and npm keeps serving AI SDK 5. What stops is the promise of fixes. Vercel backports bug fixes to a major for one year, then only critical security fixes for six more months, and has not said which of the two ends for AI SDK 5 at the end of 2026. Plan as if no fix will reach AI SDK 5 in 2027.',
  },
  {
    q: 'Can I upgrade from AI SDK 5 straight to AI SDK 7?',
    a: 'Do it in two steps. Upgrade to AI SDK 6 and run npx @ai-sdk/codemod v6, check the app, then upgrade to 7 and run npx @ai-sdk/codemod v7. Each codemod expects the version before it.',
  },
  {
    q: 'Does useChat change in AI SDK 7?',
    a: 'Not in React. The AI SDK 7 migration guide lists no breaking change to useChat from @ai-sdk/react. The one client change most chat apps meet is that isToolOrDynamicToolUIPart was removed; use isToolUIPart. In Vue, the Chat class is deprecated in favour of a new useChat composable.',
  },
  {
    q: 'Why does AI SDK 7 reject my saved chat history?',
    a: 'AI SDK 7 rejects system messages inside messages by default. Pass your system prompt as instructions. For older saved chats that already contain system messages, set allowSystemInMessages: true, but only for histories your own server wrote.',
  },
  {
    q: 'What Node.js version does AI SDK 7 need?',
    a: 'Node.js 22 or later, and every package is ESM only, so require() no longer works. Vercel recommends Node.js 24 or 26 for production.',
  },
]

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

async function paint(code: string, lang = 'tsx') {
  'use cache'
  return codeToHtml(code.replace(/^\/\/ .+\n/, ''), { lang, themes: { light: 'github-light', dark: 'github-dark-default' }, defaultColor: false })
}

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

const NOTES: { href: string; name: string }[] = [
  { href: 'https://ai-sdk.dev/docs/migration-guides/migration-guide-7-0', name: 'AI SDK, Migrate AI SDK 6.x to 7.0' },
  { href: 'https://vercel.com/blog/ai-sdk-7-1', name: 'Vercel, AI SDK 7.1 (release cadence and support)' },
  { href: 'https://ai-sdk.dev/docs/migration-guides/migration-guide-6-0', name: 'AI SDK, Migrate AI SDK 5.x to 6.0' },
]

export default async function GuideAiSdk7() {
  const [install, route6, route7, saved, client, from5, from5cmd] = await Promise.all([
    paint(INSTALL, 'bash'),
    paint(ROUTE6),
    paint(ROUTE7),
    paint(SAVED),
    paint(CLIENT),
    paint(FROM5),
    paint(FROM5_CMD, 'bash'),
  ])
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
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">The route changes, what useChat keeps, and the three things the codemods miss.</p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[520px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)] sm:w-[42%]">
              <VersionsPanel />
            </div>
          </figure>

          <div className="mx-auto mt-24 max-w-[676px] sm:mt-32">
            <p className={`${P} mt-0`}>
              <Lead>Short answer:</Lead> AI SDK 5 support ends at the end of 2026, and AI SDK 6 support ends on June 1, 2027.
              <Note n={2} /> For a chat app, the upgrade to 7 is mostly renames in the route, and <Code>npx @ai-sdk/codemod v7</Code> does most of them.
              <Note n={1} /> React’s <Code>useChat</Code> keeps its API. The codemods miss three things: saved chats that contain system messages, usage numbers that now count every step, and
              Node.js 22 with ESM.
            </p>
          </div>

          <div className="mx-auto max-w-[676px]">
            <Section id="ai-sdk-5-end-of-support" title="AI SDK 5 end of support: what changes">
              <p className={P}>
                Vercel’s post on AI SDK 7.1 says it in one line: AI SDK 5 support ends at the end of 2026, and AI SDK 6 support ends on June 1, 2027.
                <Note n={2} /> It gives no calendar day for AI SDK 5, so treat December 31 as the last day.
              </p>
              <p className={P}>
                <Lead>Nothing breaks on January 1.</Lead> The package stays on npm and your app runs as it did. What ends is the promise of fixes. A major gets a year of bug fixes, then six
                months of critical security fixes only. The post doesn’t say which of those two ends for AI SDK 5, so plan as if neither reaches it in 2027.
              </p>
              <p className={P}>
                <Lead>What that means for a chat app:</Lead> a provider that changes its API, a new model your users ask for, or a streaming bug found next year gets fixed in 6 and 7, not
                in 5. The longer you wait, the more of those you carry by hand.
              </p>
              <p className={P}>
                <Lead>What to do:</Lead> upgrade to 6 now, which buys you until June 2027, then to 7 while the change is small. Both steps are below, with the codemods that do most of the
                work.
              </p>
            </Section>

            <Section id="versions" title="Which version you’re on">
              <p className={P}>
                Run <Code>npm ls ai</Code>. The major is the first number. Vercel now ships one major a year, in June, and supports the one before it for a year with bug fixes, then six months with
                critical security fixes only.
                <Note n={2} />
              </p>
              <p className={P}>
                <Lead>On 6:</Lead> you have until June 2027, but the upgrade is small, so do it while it is.{' '}
                <Lead>On 5:</Lead> go through 6 first. It is the bigger step for a chat app, covered in{' '}
                <a href="#from5" className={A}>
                  Coming from AI SDK 5
                </a>
                .
              </p>
            </Section>

            <Section id="before" title="Before you start">
              <p className={P}>
                <Lead>Node.js 22 or later.</Lead> AI SDK 7 drops 18 and 20. Vercel recommends 24 or 26 in production, since 22 left maintenance in April 2026.
                <Note n={1} /> Check your host’s runtime setting as well as your machine.
              </p>
              <p className={P}>
                <Lead>ESM only.</Lead> Every AI SDK package dropped CommonJS, so <Code>require(&apos;ai&apos;)</Code> fails. A Next.js app is already ESM. A separate Node server or worker may need{' '}
                <Code>&quot;type&quot;: &quot;module&quot;</Code> in its <Code>package.json</Code>.
              </p>
            </Section>

            <Section id="upgrade" title="Upgrade and run the codemods">
              <p className={P}>
                Commit first, so the codemod’s changes show as one diff. Upgrade <Code>ai</Code>, <Code>@ai-sdk/react</Code> and every provider package together, since they move as a set.
              </p>
              <Snippet code={INSTALL} html={install} />
              <p className={P}>
                The <Code>v7</Code> codemod runs every v6-to-v7 transform: the renames below, the stream helpers, the moved usage fields.
                <Note n={1} /> Vercel also ships an agent skill for the same job (<Code>npx skills add vercel/ai --skill migrate-ai-sdk-v6-to-v7</Code>) if you would rather ask your coding agent.
              </p>
            </Section>

            <Section id="route" title="The chat route">
              <p className={P}>Here is a typical AI SDK 6 route, then the same route on 7:</p>
              <Snippet code={ROUTE6} html={route6} />
              <Snippet code={ROUTE7} html={route7} />
              <p className={P}>
                Most old names still work in 7 as deprecated aliases and will be removed in 8, so the app runs before you finish. Two are already gone.
                <Note n={1} />
              </p>
              <table className="mt-7 w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--line)] text-[13px] text-ink-3">
                    <th scope="col" className="py-2 pr-4 font-normal">
                      AI SDK 6
                    </th>
                    <th scope="col" className="py-2 pr-4 font-normal">
                      AI SDK 7
                    </th>
                    <th scope="col" className="py-2 font-normal">
                      Old name
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
                  {RENAMES.map((r) => (
                    <tr key={r.from} className="align-baseline">
                      <td className="py-2.5 pr-4 font-mono text-[13px] text-ink-2 [overflow-wrap:anywhere]">{r.from}</td>
                      <td className="py-2.5 pr-4 font-mono text-[13px] text-ink [overflow-wrap:anywhere]">{r.to}</td>
                      <td className={`whitespace-nowrap py-2.5 text-[14px] ${r.old === 'removed' ? 'text-[var(--warn-ink)]' : 'text-ink-3'}`}>{r.old === 'removed' ? 'Removed' : 'Still works'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={P}>
                <Lead>Pass the tools to <Code>convertToModelMessages</Code>.</Lead> With <Code>{'{ tools }'}</Code>, answered tool calls go back to the model in the shape each tool expects.
              </p>
              <p className={P}>
                <Lead>Approvals moved to the call.</Lead> If a tool asked first with <Code>needsApproval</Code>, list it under <Code>toolApproval</Code> on <Code>streamText</Code> instead. The full
                pattern, with the chat side, is in{' '}
                <Link href="/guides/human-in-the-loop-approvals" className={A}>
                  Agents that ask first
                </Link>
                .
              </p>
            </Section>

            <Section id="saved" title="Saved chats">
              <p className={P}>
                This is the change most likely to break a chat app that worked yesterday. AI SDK 7 rejects <Code>{"{ role: 'system' }"}</Code> messages inside <Code>messages</Code> by default.
                <Note n={1} /> If you put the system prompt into the history and saved it to a database, every old chat now fails when it is reopened.
              </p>
              <p className={P}>
                Move the prompt to <Code>instructions</Code> for new chats. For histories already saved, opt back in on the route that loads them:
              </p>
              <Snippet code={SAVED} html={saved} />
              <p className={P}>
                Keep that to messages your own server wrote. If users can edit or import messages, one of them could add a system message and rewrite your prompt.
              </p>
            </Section>

            <Section id="usage" title="Usage and cost numbers">
              <p className={P}>
                In AI SDK 6, <Code>usage</Code> held the last step and <Code>totalUsage</Code> held them all. In 7, <Code>usage</Code> counts every step, <Code>totalUsage</Code> is deprecated, and the
                last step lives on <Code>finalStep.usage</Code>.
                <Note n={1} /> The same goes for <Code>toolCalls</Code>, <Code>toolResults</Code> and <Code>content</Code>.
              </p>
              <p className={P}>
                A cost meter that read <Code>usage</Code> will jump after the upgrade even though nothing costs more. One that read <Code>totalUsage</Code> keeps its numbers. Check which one yours read
                before you compare a week of costs across the upgrade.
              </p>
            </Section>

            <Section id="client" title="useChat and the client">
              <p className={P}>
                The migration guide lists no breaking change to React’s <Code>useChat</Code>: <Code>messages</Code>, <Code>sendMessage</Code>, <Code>addToolApprovalResponse</Code> and{' '}
                <Code>sendAutomaticallyWhen</Code> work as they did.
                <Note n={1} /> What a chat UI does meet is the tool part helpers:
              </p>
              <Snippet code={CLIENT} html={client} />
              <p className={P}>
                In Vue, the <Code>Chat</Code> class is deprecated in favour of a new <Code>useChat</Code> composable. The class still works, so it can move later.
              </p>
            </Section>

            <Section id="from5" title="Coming from AI SDK 5">
              <p className={P}>
                Go to 6 first, check the app, then to 7. Each codemod expects the version before it.
                <Note n={3} />
              </p>
              <Snippet code={FROM5_CMD} html={from5cmd} />
              <p className={P}>For a chat app, three changes in 6 matter most:</p>
              <p className={P}>
                <Lead><Code>convertToModelMessages</Code> is async.</Lead> Without <Code>await</Code> the model gets a promise instead of messages. The codemod adds it, but not where the call is
                hidden behind your own helper.
              </p>
              <p className={P}>
                <Lead><Code>isToolUIPart</Code> changed meaning.</Lead> In 5 it matched static tools only. In 6 that check is <Code>isStaticToolUIPart</Code>, and <Code>isToolUIPart</Code> matches
                dynamic tools too, such as MCP tools. Code that kept the old name still compiles and quietly starts drawing dynamic tool calls.
              </p>
              <Snippet code={FROM5} html={from5} />
              <p className={P}>
                <Lead>Tool parts have three new states.</Lead> <Code>approval-requested</Code>, <Code>approval-responded</Code> and <Code>output-denied</Code>. An exhaustive{' '}
                <Code>switch</Code> on <Code>part.state</Code> now fails to compile until it handles them, which is the right moment to decide what each one shows.
              </p>
            </Section>

            <Section id="check" title="What to check after">
              <p className={P}>
                The upgrade can pass the type check and still break in a running chat. Before you ship, try each of these by hand. What each state should look like is in{' '}
                <Link href="/guides/ai-agent-ui" className={A}>
                  AI agent UI patterns
                </Link>
                .
              </p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[28px] text-[color-mix(in_oklab,var(--ink)_90%,transparent)] marker:text-ink-3">
                <li>a new chat streams, and stopping it mid-reply works;</li>
                <li>a reply that calls a tool shows the call, then the result;</li>
                <li>a tool that asks first shows the request, and both yes and no go through;</li>
                <li>an old saved chat opens and continues;</li>
                <li>an error from the provider shows in the chat, not as a blank reply;</li>
                <li>the cost or token numbers match a run you can count by hand.</li>
              </ul>
              <p className={P}>
                If the chat screens themselves need work while you’re in there, Detent’s{' '}
                <Link href="/blocks/agent-chat" className={A}>
                  Agent chat
                </Link>{' '}
                (Pro) runs on AI SDK 7’s <Code>useChat</Code> and <Code>toolApproval</Code>, with every one of those states drawn, and the free{' '}
                <Link href="/components/prompt" className={A}>
                  Prompt box
                </Link>{' '}
                installs with the shadcn CLI. For a wider look, see{' '}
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
              <p className="mt-5 text-[14px] leading-[24px] text-ink-3">Every code sample on this page was typechecked against ai 7.0.153 and @ai-sdk/react 4.0.157.</p>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
