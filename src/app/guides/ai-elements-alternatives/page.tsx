import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { guide } from '@/catalog/guides'
import { PRO_BLOCK_COUNT, PRO_COMPONENTS } from '@/catalog/pro'
import { ForPlan } from '@/site/Owned'
import { ProPitch } from '@/site/ProPitch'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { AltPanel } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'

/* The alternatives page, in the same layout as the other guides. People searching this are choosing a library, so the
   answer comes first, then one table, then each library with where it is good and where it falls short. Every fact is
   from the library's own site or repository, checked on the date below; Detent is one row among six, not the winner. */

const PATH = '/guides/ai-elements-alternatives'
const G = guide(PATH)
const TITLE = G.title
const CHECKED = 'Dec 4, 2026'
const RECHECKED = 'Dec 14, 2026'
const LEDE =
  'Vercel’s AI Elements is being replaced by AI Elements in shadcn/ui. If you are choosing what to use instead, these are the eight libraries worth a look for AI chat UI in React, with what each covers, what it costs, and who it suits.'

/* What shows under the title in search: kept under 155 characters so Google doesn't cut it. */
const DESC = G.description

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

type Lib = {
  id: string
  name: string
  site: string
  kind: string
  price: string
  licence: string
  aiSdk: string
  covers: string
  good: string[]
  watch: string[]
  pick: string
  /** Our own head-to-head page for this library, when we have one */
  compare?: string
  ours?: boolean
}

const LIBS: Lib[] = [
  {
    id: 'shadcn',
    name: 'shadcn/ui AI Elements',
    site: 'https://ui.shadcn.com/docs/ai-elements',
    kind: 'Patterns you copy in',
    price: 'Free',
    licence: 'MIT',
    aiSdk: 'Yes, renders from AI SDK message parts',
    covers: 'Chat, message, prompt input, reasoning, tool, confirmation, sources, model selector, plan, queue, task and more: 21 patterns',
    good: ['The official successor, maintained by the shadcn/ui team', 'Keeps the export names and props of the old files, so moving a file is easy', 'Built on the same components as the rest of your shadcn/ui app'],
    watch: ['No voice, audio, artifact or canvas patterns; the docs tell you to build those yourself', 'Patterns, not finished screens: states and motion are yours to design'],
    pick: 'You were on AI Elements and want the default path.',
  },
  {
    id: 'assistant-ui',
    name: 'assistant-ui',
    site: 'https://www.assistant-ui.com',
    compare: '/compare/assistant-ui',
    kind: 'Chat runtime plus components',
    price: 'Free; optional hosted cloud from $50 a month',
    licence: 'MIT',
    aiSdk: 'Yes, with a first-party adapter for AI SDK v7',
    covers: 'Thread, composer, reasoning, tool calls, approval card, sources, dictation, read aloud, artifact card, canvas, model picker, attachments, branches, thread list',
    good: ['The widest set of chat components of any library here', 'Handles chat state for you: streaming, editing, branching, history', 'Also works with LangGraph, AG-UI and Google ADK'],
    watch: ['A runtime you install from npm, so part of it is not code you own', 'Saved threads need its cloud or your own backend'],
    pick: 'You want the chat logic handled, not just the UI.',
  },
  {
    id: 'prompt-kit',
    name: 'prompt-kit',
    site: 'https://www.prompt-kit.com',
    kind: 'Chat kit you copy in',
    price: 'Free',
    licence: 'MIT',
    aiSdk: 'Lists the AI SDK and OpenAI SDK as integrations',
    covers: 'Chat container, message, prompt input, markdown, code block, reasoning, chain of thought, tool, source, steps, file upload: 19 components',
    good: ['Small and easy to read', 'Installs with the shadcn CLI, one component at a time'],
    watch: ['No voice, model picker, approvals or artifacts', 'Quieter lately: last commit Sep 28, 2026'],
    pick: 'You want a light, classic chat UI and nothing more.',
  },
  {
    id: 'copilotkit',
    name: 'CopilotKit',
    site: 'https://www.copilotkit.ai',
    compare: '/compare/copilotkit',
    kind: 'Agent framework',
    price: 'Free; paid cloud from $49 a month',
    licence: 'MIT',
    aiSdk: 'Partly; built mainly for agent frameworks over its AG-UI protocol',
    covers: 'Chat sidebar and popup, generative UI, shared state between app and agent, human-in-the-loop approvals, frontend tools, voice',
    good: ['Connects a copilot to LangGraph, Mastra, CrewAI and other agent backends', 'Shared state lets the agent read and change your app', 'React, Angular, Vue and React Native'],
    watch: ['A framework to adopt, not a set of components to restyle', 'Fewer chat parts than the others: no reasoning, sources or model picker listed'],
    pick: 'You are building a copilot inside an existing app, backed by an agent framework.',
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs UI',
    site: 'https://ui.elevenlabs.io',
    kind: 'Voice kit you copy in',
    price: 'Free',
    licence: 'MIT',
    aiSdk: 'Not stated',
    covers: 'Orb, waveforms, voice button, speech input, mic and voice pickers, transcript viewer, audio player, conversation bar',
    good: ['Covers exactly the voice and audio pieces shadcn/ui did not rebuild', 'Installs with the shadcn CLI'],
    watch: ['Voice only: you still need chat parts from somewhere else', 'Its README does not say how it works with the AI SDK'],
    pick: 'Your product talks, and you need the voice parts.',
  },
  {
    id: 'hextaui',
    name: 'HextaUI',
    site: 'https://hextaui.com',
    kind: 'Components you copy in, plus paid AI blocks',
    price: 'Free components; Pro $49 once for one developer, $249 for a team',
    licence: 'Components MIT; Pro blocks under its own licence',
    aiSdk: 'Yes, every Pro block ships with an AI SDK example',
    covers: 'Pro AI blocks: chat thread, chat sidebar, tool calls, thinking, streaming, artifact, diff review, voice mode, model compare, memory, subagents and more; prompt input is free',
    good: ['A wide set of AI blocks, each with an AI SDK example', 'Free components are MIT, built on shadcn/ui and Base UI', 'Installs with the shadcn CLI'],
    watch: ['Of the AI blocks, only the prompt input is free', 'A young project: a small community on GitHub so far'],
    pick: 'You want many AI chat blocks wired to the AI SDK and are happy to pay once.',
  },
  {
    id: 'chatcn',
    name: 'chatcn',
    site: 'https://chatcn.dev',
    kind: 'Large kit you copy in',
    price: 'Free tier; Pro $99 once',
    licence: 'Free for personal and commercial use; no open-source licence named on the site',
    aiSdk: 'Yes, with adapters for the AI SDK, assistant-ui, AG-UI and LangGraph',
    covers: 'Chatbot, message, composer, tool call, reasoning, voice orb, computer view, research progress and many non-chat pieces such as effects and marketing sections',
    good: ['A very large catalog, with a generous free tier', 'Adapters map other libraries’ message formats onto its props', 'Installs with the shadcn CLI'],
    watch: ['No public repository linked from the site, and no named open-source licence', 'Much of the catalog is effects and marketing sections, not chat'],
    pick: 'You want the biggest catalog and adapters for several agent frameworks.',
  },
  {
    id: 'detent',
    name: 'Detent UI',
    site: '/',
    kind: 'Finished pieces you copy in',
    price: 'Free pieces; Pro $149 once',
    licence: 'Free pieces MIT; Pro for one person, unlimited projects',
    aiSdk: 'The Pro agent chat is wired to the AI SDK; the free pieces take plain props, so they work with any SDK',
    covers: 'Prompt box, model and effort picker, voice note, diff review (free); agent chat with tool approvals, agent canvas, whole agent screens (Pro)',
    good: ['Pieces arrive finished: states, motion and real content worked out', 'Fills the gaps: voice note with transcript, artifact canvas, code diff review', 'Installs with the shadcn CLI and takes your theme'],
    watch: ['A smaller set than shadcn/ui or assistant-ui: it does not cover every chat part', 'No chat runtime: state stays with your own code or the AI SDK'],
    pick: 'You want product-grade AI screens without designing them yourself.',
    ours: true,
  },
]

/* Looked at and left out, with the reason, so readers don't have to check them again. */
const SKIPPED: { name: string; why: string }[] = [
  { name: 'Tambo', why: 'its hosted cloud closed on Oct 31, 2026 and the team has moved to a new product' },
  { name: 'shadcn-chatbot-kit', why: 'no changes since Feb 2026, with thinking and voice still marked in progress' },
  { name: 'Kibo UI AI components', why: 'folded into AI Elements; the old pages now redirect there' },
  { name: 'LangChain agent-chat-ui', why: 'archived on Nov 3, 2026' },
  { name: 'llm-ui', why: 'renders streamed output only, and its last release was in 2024' },
]

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'What is the best alternative to AI Elements?',
    a: 'For most apps, shadcn/ui’s AI Elements: it is the official successor, it is free and MIT, and moving a file keeps its exports. Pick assistant-ui if you want chat state handled for you, and a component library such as Detent, HextaUI or chatcn if you want finished screens.',
  },
  {
    q: 'Is assistant-ui better than AI Elements?',
    a: 'They do different jobs. AI Elements gives you components and leaves chat state to you and the AI SDK. assistant-ui is a runtime that also handles streaming, editing, branching and history. Choose assistant-ui when you want that logic handled; choose AI Elements when you want the least to install.',
  },
  {
    q: 'Which AI chat UI libraries work with the Vercel AI SDK?',
    a: 'shadcn/ui AI Elements renders AI SDK message parts directly, assistant-ui has a first-party AI SDK adapter, HextaUI ships an AI SDK example in every Pro block, chatcn has an AI SDK adapter, and Detent’s Pro agent chat is wired to the AI SDK. prompt-kit lists the AI SDK as an integration.',
  },
  {
    q: 'Which libraries replace the AI Elements voice and artifact files?',
    a: 'shadcn/ui did not rebuild them. For voice, use ElevenLabs UI or Detent’s free Voice note. For an artifact beside the chat, use assistant-ui’s canvas, HextaUI’s Artifact block or Detent’s Agent canvas.',
  },
  {
    q: 'Are these libraries free for commercial use?',
    a: 'shadcn/ui AI Elements, assistant-ui, prompt-kit, CopilotKit and ElevenLabs UI are MIT. HextaUI and Detent have MIT free pieces and a paid one-time Pro tier. chatcn’s free tier is free for commercial use under its own terms.',
  },
]

const SECTIONS = [
  { id: 'answer', name: 'Short answer' },
  { id: 'table', name: 'Side by side' },
  ...LIBS.map((l) => ({ id: l.id, name: l.name })),
  { id: 'versus', name: 'AI Elements vs assistant-ui' },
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

/* The list as an ItemList too, so search and AI answers can read the six names in order. */
const listGraph = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: TITLE,
  itemListElement: LIBS.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.name, url: l.site.startsWith('/') ? url(l.site) : l.site })),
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

/* One row per library: name, what it is, price. Wide enough to read on a phone without scrolling sideways. */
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

function Facts({ l }: { l: Lib }) {
  const rows: [string, string][] = [
    ['What it is', l.kind],
    ['Price', l.price],
    ['Licence', l.licence],
    ['AI SDK', l.aiSdk],
    ['Covers', l.covers],
  ]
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

export default function GuideAiElementsAlternatives() {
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
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">What each one covers, what it costs, where it falls short, and which to pick for your app.</p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[560px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)] sm:w-[46%]">
              <AltPanel />
            </div>
          </figure>

          <div className="mx-auto max-w-[676px]">
            <Section id="answer" title="Short answer">
              <p className={P}>
                <Lead>For most apps, use shadcn/ui’s AI Elements.</Lead> It is the official successor, it is free, and moving a file from the old library keeps its exports. Add{' '}
                <Lead>assistant-ui</Lead> if you want chat state handled for you, <Lead>ElevenLabs UI</Lead> or Detent for voice, and a component library for finished screens: <Lead>HextaUI</Lead> or{' '}
                <Lead>chatcn</Lead> for many AI blocks, <Lead>Detent</Lead> for agent screens like approvals, an artifact canvas or a code diff review.
              </p>
              <p className={P}>
                Your old AI Elements files keep working whichever you choose, so there is no rush. For what moved where, see{' '}
                <Link href="/guides/ai-elements-deprecated" className={A}>
                  AI Elements is being deprecated
                </Link>
                .
              </p>
              {/* one quiet line early, so a reader who only skims the answer still sees where Detent's paid screens are */}
              <ForPlan
                none={
                  <p className="mt-5 text-[15px] leading-[1.6] text-ink-3">
                    Building agent screens?{' '}
                    <Link href="/pro" data-cta="guide-note" className={`${A} text-ink-2 hover:text-ink`}>
                      Detent Pro has {PRO_BLOCK_COUNT} whole screens and {PRO_COMPONENTS.length} components for them, paid once
                    </Link>
                    .
                  </p>
                }
              />
            </Section>

            <Section id="table" title="Side by side">
              <Table />
              <p className="mt-4 text-[13.5px] text-ink-3">Prices and details from each library’s own site and repository, checked {CHECKED}; chatcn checked {RECHECKED}, HextaUI Dec 19, 2026.</p>
            </Section>

            {LIBS.map((l) => (
              <Section key={l.id} id={l.id} title={l.ours ? `${l.name} (ours)` : l.name}>
                <p className={P}>
                  <Lead>Pick it if</Lead> {l.pick.charAt(0).toLowerCase() + l.pick.slice(1)}{' '}
                  <Out href={l.site}>{l.ours ? 'detentui.com' : l.site.replace(/^https:\/\/(www\.)?/, '')}</Out>
                  {l.compare && (
                    <>
                      {' · '}
                      <Out href={l.compare}>{l.name} vs Detent</Out>
                    </>
                  )}
                </p>
                <Facts l={l} />
                <Points title="Good" items={l.good} />
                <Points title="Watch for" items={l.watch} />
              </Section>
            ))}

            <Section id="versus" title="AI Elements vs assistant-ui">
              <p className={P}>
                <Lead>They solve different halves of a chat.</Lead> AI Elements, now in shadcn/ui, is a set of components you copy in. It draws the messages, tool calls and prompt input, and leaves the
                chat state to you and the AI SDK’s <code className="rounded-[4px] bg-surface-2 px-1 py-px font-mono text-[14px]">useChat</code>. assistant-ui is a runtime with components on top: it keeps
                the thread, streaming, edits, branches and history for you, and you restyle its parts.
              </p>
              <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                <div aria-hidden className="hidden py-2 text-[13px] text-ink-3 sm:grid sm:grid-cols-[140px_1fr_1fr] sm:gap-6">
                  <span />
                  <span>AI Elements</span>
                  <span>assistant-ui</span>
                </div>
                {(
                  [
                    ['What you install', 'Source files in your repo', 'An npm runtime plus components'],
                    ['Chat state', 'Yours, with the AI SDK', 'Handled: threads, edits, branches'],
                    ['Saved threads', 'Your own backend', 'Its cloud or your own backend'],
                    ['Backends', 'AI SDK', 'AI SDK, LangGraph, AG-UI, Google ADK'],
                    ['Price', 'Free, MIT', 'Free, MIT; cloud from $50 a month'],
                  ] as const
                ).map(([k, a, b]) => (
                  <div key={k} className="grid gap-1 py-3 sm:grid-cols-[140px_1fr_1fr] sm:gap-6">
                    <dt className="text-[13.5px] text-ink-3">{k}</dt>
                    <dd className="text-[15px] leading-[24px] text-ink-2">
                      <span className="text-ink-3 sm:hidden">AI Elements: </span>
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
                <Lead>Pick AI Elements</Lead> when you already use the AI SDK and want the least to install. <Lead>Pick assistant-ui</Lead> when editing, branching or a thread list matter and you would
                rather not build that state yourself. Either way, finished pieces such as an approval flow or a diff review can sit beside them, since both work with shadcn/ui.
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
                <Lead>Start from what your app does, not from the library.</Lead> A plain chatbot needs a thread, a message and a prompt input, and every library here has those. The differences show up in
                the harder parts.
              </p>
              <p className={P}>
                <Lead>Agents that act need approvals.</Lead> If your agent sends, refunds or deletes, you need a screen where a person says yes first. shadcn/ui has a Confirmation pattern,
                assistant-ui an approval card, and Detent’s{' '}
                <Link href="/blocks/agent-chat" className={A}>
                  Agent chat
                </Link>{' '}
                ships the whole flow. The{' '}
                <Link href="/guides/human-in-the-loop-approvals" className={A}>
                  approvals guide
                </Link>{' '}
                shows how it works with the AI SDK.
              </p>
              <p className={P}>
                <Lead>Voice and artifacts are where the gaps are.</Lead> shadcn/ui did not rebuild the audio player, transcription or artifact files. For voice, ElevenLabs UI or Detent’s{' '}
                <Link href="/components/voicenote" className={A}>
                  Voice note
                </Link>
                ; for an artifact beside the chat, assistant-ui’s canvas or Detent’s{' '}
                <Link href="/components/agent-canvas" className={A}>
                  Agent canvas
                </Link>
                .
              </p>
              <p className={P}>
                <Lead>Mixing is fine.</Lead> The copy-in libraries all install with the shadcn CLI and share your theme, so a shadcn/ui chat with a Detent diff review and an ElevenLabs orb is a normal
                setup. If the diff is the part you are choosing, the{' '}
                <Link href="/guides/react-diff-viewer" className={A}>
                  React diff viewer comparison
                </Link>{' '}
                puts seven libraries side by side.
              </p>
            </Section>

            {/* where readers have just been told what to look for: the screens that guide names, finished, with the way to buy */}
            <ProPitch
              shelf="blocks"
              picks={['agent-chat', 'code-review', 'support-inbox', 'voice-mode']}
              cta="guide-pitch"
              className="mt-16"
              title={
                <>
                  Want the agent screens finished? <span className="text-quiet">Pro has them, every state worked out.</span>
                </>
              }
              line={`${PRO_BLOCK_COUNT} whole screens and ${PRO_COMPONENTS.length} components, with the Detent workspace template. Source in your project, yours to change, in unlimited projects.`}
            />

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
                  1. <Out href="https://github.com/vercel/ai-elements">vercel/ai-elements README</Out> and <Out href="https://ui.shadcn.com/docs/changelog/2026-10-ai-elements">shadcn/ui changelog, October 2026</Out>.
                </li>
                <li>
                  2. <Out href="https://ui.shadcn.com/docs/ai-elements">shadcn/ui AI Elements</Out>, including what it does not replace.
                </li>
                <li>
                  3. <Out href="https://www.assistant-ui.com/pricing">assistant-ui pricing</Out> and <Out href="https://www.assistant-ui.com/docs/integrations/frameworks/ai-sdk">its AI SDK integration</Out>.
                </li>
                <li>
                  4. <Out href="https://github.com/ibelick/prompt-kit">ibelick/prompt-kit</Out>.
                </li>
                <li>
                  5. <Out href="https://www.copilotkit.ai/pricing">CopilotKit pricing</Out> and <Out href="https://github.com/CopilotKit/CopilotKit">CopilotKit/CopilotKit</Out>.
                </li>
                <li>
                  6. <Out href="https://github.com/elevenlabs/ui">elevenlabs/ui</Out>.
                </li>
                <li>
                  7. <Out href="https://github.com/tambo-ai/tambo">tambo-ai/tambo</Out>, <Out href="https://github.com/Blazity/shadcn-chatbot-kit">Blazity/shadcn-chatbot-kit</Out>,{' '}
                  <Out href="https://github.com/langchain-ai/agent-chat-ui">langchain-ai/agent-chat-ui</Out>, <Out href="https://github.com/richardgill/llm-ui">richardgill/llm-ui</Out>.
                </li>
                <li>
                  8. <Out href="https://hextaui.com/pricing">HextaUI pricing</Out>, <Out href="https://github.com/preetsuthar17/hextaui">preetsuthar17/hextaui</Out> and{' '}
                  <Out href="https://chatcn.dev/pricing">chatcn pricing</Out>, checked {RECHECKED}.
                </li>
                <li>All others checked {CHECKED}. Prices change; the library’s own page wins if it disagrees with this one.</li>
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
