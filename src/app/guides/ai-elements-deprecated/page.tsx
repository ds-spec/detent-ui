import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { codeToHtml } from 'shiki'
import { guide } from '@/catalog/guides'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { MigratePanel } from '../Art'
import { Rail } from '../human-in-the-loop-approvals/Rail'
import { Snippet } from '../human-in-the-loop-approvals/Snippet'
import { INSTALL, VOICE } from './code'

/* Same layout as the approvals guide (after OpenAI's articles). This one answers a question people are asking this week,
   so the answer comes first, every claim links to its source, and Detent appears only where shadcn/ui left a gap. */

const PATH = '/guides/ai-elements-deprecated'
const G = guide(PATH)
const TITLE = G.title
const LEDE =
  'Vercel’s AI Elements is deprecated at the end of November 2026 and moves to shadcn/ui. Code you already copied keeps working, so you don’t have to migrate. What changes is where new patterns come from, and which elements were not rebuilt.'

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

const SECTIONS = [
  { id: 'files', name: 'Every file' },
  { id: 'changed', name: 'What changed' },
  { id: 'migrate', name: 'Do you have to migrate?' },
  { id: 'move', name: 'Moving one file' },
  { id: 'gaps', name: 'What was not rebuilt' },
  { id: 'new', name: 'Starting a new project' },
  { id: 'faq', name: 'Questions' },
  { id: 'notes', name: 'Notes' },
]

/* shadcn/ui's own table of what replaces each file (note 1), with the Detent piece beside it only where Detent ships a
   finished counterpart. The files shadcn/ui did not rebuild are in GAPS below. */
const REPLACED: { file: string; now: string; detent?: { name: string; href: string; pro?: boolean } }[] = [
  { file: 'agent.tsx', now: 'Subagent' },
  { file: 'attachments.tsx', now: 'Attachment' },
  { file: 'chain-of-thought.tsx', now: 'Chain of Thought' },
  { file: 'checkpoint.tsx', now: 'Checkpoint' },
  { file: 'code-block.tsx', now: 'Code Block' },
  { file: 'commit.tsx', now: 'Trace' },
  { file: 'confirmation.tsx', now: 'Confirmation', detent: { name: 'Agent chat, with tool approvals', href: '/blocks/agent-chat', pro: true } },
  { file: 'context.tsx', now: 'Context' },
  { file: 'conversation.tsx', now: 'Chat' },
  { file: 'file-tree.tsx', now: 'File Tree' },
  { file: 'inline-citation.tsx', now: 'Inline Citation' },
  { file: 'message.tsx', now: 'Message' },
  { file: 'model-selector.tsx', now: 'Model Selector', detent: { name: 'Model & effort', href: '/components/models' } },
  { file: 'plan.tsx', now: 'Plan' },
  { file: 'prompt-input.tsx', now: 'Prompt Input', detent: { name: 'Prompt box', href: '/components/prompt' } },
  { file: 'question.tsx', now: 'Questionnaire' },
  { file: 'queue.tsx', now: 'Queue' },
  { file: 'reasoning.tsx', now: 'Reasoning' },
  { file: 'shimmer.tsx', now: 'Shimmer' },
  { file: 'sources.tsx', now: 'Sources' },
  { file: 'stack-trace.tsx', now: 'Stack Trace' },
  { file: 'suggestion.tsx', now: 'Suggestion' },
  { file: 'task.tsx', now: 'Task' },
  { file: 'terminal.tsx', now: 'Terminal' },
  { file: 'test-results.tsx', now: 'Test Results' },
  { file: 'tool.tsx', now: 'Tool' },
]

/* Shown on the page and sent as FAQPage schema, word for word. */
const FAQ = [
  {
    q: 'Is Vercel AI Elements deprecated?',
    a: 'Yes. The AI Elements repository and elements.ai-sdk.dev say the project moves to shadcn/ui and is deprecated at the end of November 2026. Its patterns now live in the shadcn/ui docs.',
  },
  {
    q: 'Do I have to migrate my AI Elements code?',
    a: 'No. The files were copied into your project, so they keep working, and nothing is fetched at runtime. Move a file onto its shadcn/ui version when you are already changing it.',
  },
  {
    q: 'What replaces the AI Elements artifact, canvas and audio player?',
    a: 'shadcn/ui did not rebuild them. Build artifact.tsx from Card, Button and Tooltip and the canvas from React Flow, or use the Detent Agent canvas (Pro). Build audio-player.tsx and transcription.tsx from an audio element with Button Group and Slider, or use the Detent Voice note (free, MIT).',
  },
  {
    q: 'What are the alternatives to AI Elements?',
    a: 'shadcn/ui AI Elements is the official successor. assistant-ui adds a chat runtime, prompt-kit is a light chat kit, CopilotKit is an agent framework, ElevenLabs UI covers voice, and HextaUI, chatcn and Detent sell finished AI blocks. The AI Elements alternatives guide compares all eight.',
  },
]

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

async function paint(code: string) {
  'use cache'
  return codeToHtml(code.replace(/^\/\/ \S+\n/, ''), { lang: 'tsx', themes: { light: 'github-light', dark: 'github-dark-default' }, defaultColor: false })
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

/* Elements shadcn/ui did not rebuild, and what fills each gap. shadcn's own suggestion comes first; Detent only where it
   ships a finished piece. */
const GAPS: { file: string; build: ReactNode; ready?: ReactNode }[] = [
  {
    file: 'audio-player.tsx, transcription.tsx',
    build: 'an audio element with Button Group and Slider; a Button per transcript segment',
    ready: (
      <>
        Detent{' '}
        <Link href="/components/voicenote" className={A}>
          Voice note
        </Link>{' '}
        (free, MIT): waveform, speed, and a transcript that follows playback
      </>
    ),
  },
  {
    file: 'artifact.tsx, canvas.tsx and the React Flow files',
    build: 'Card, Button and Tooltip; React Flow for the canvas',
    ready: (
      <>
        Detent{' '}
        <Link href="/components/agent-canvas" className={A}>
          Agent canvas
        </Link>{' '}
        (Pro): a chat beside the artifact it edits
      </>
    ),
  },
  { file: 'mic-selector.tsx, voice-selector.tsx', build: 'Combobox' },
  { file: 'web-preview.tsx', build: 'an iframe with Input Group for the address bar' },
  { file: 'speech-input.tsx', build: 'Button and Spinner with the Web Speech API' },
  { file: 'sandbox.tsx, schema-display.tsx, snippet.tsx', build: 'Trace, Tabs, Collapsible, Code Block and Input Group' },
]

export default async function GuideAiElements() {
  const [install, voice] = await Promise.all([paint(INSTALL), paint(VOICE)])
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
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">Nothing you copied breaks. Here is what moved, what was not rebuilt, and what to use instead.</p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] place-items-center overflow-hidden rounded-[6px] px-4 py-12 sm:mt-24 sm:aspect-[2/1] sm:px-0 sm:py-0">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[560px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)] sm:w-[46%]">
              <MigratePanel />
            </div>
          </figure>

          <div className="mx-auto mt-24 max-w-[676px] sm:mt-32">
            <p className={`${P} mt-0`}>
              <Lead>Short answer:</Lead> AI Elements from elements.ai-sdk.dev is deprecated at the end of November 2026 and replaced by AI Elements in shadcn/ui.
              <Note n={1} /> The components you installed were copied into your project, so they keep working as they are. You don’t have to migrate. You only have to decide what to do about the
              handful of elements shadcn/ui did not rebuild, and where new patterns come from.
            </p>
          </div>

          <div className="mx-auto max-w-[676px]">
            <Section id="files" title="Every file and what replaces it">
              <p className={P}>
                Twenty-six files have a shadcn/ui replacement. The Detent column names a finished piece only where Detent ships one. The other 23 files are under{' '}
                <a href="#gaps" className={A}>
                  What was not rebuilt
                </a>
                .<Note n={1} />
              </p>
              <table className="mt-7 w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--line)] text-[13px] text-ink-3">
                    <th scope="col" className="py-2 pr-4 font-normal">
                      AI Elements
                    </th>
                    <th scope="col" className="py-2 pr-4 font-normal">
                      shadcn/ui
                    </th>
                    <th scope="col" className="py-2 font-normal">
                      Detent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
                  {REPLACED.map((r) => (
                    <tr key={r.file} className="align-baseline">
                      <td className="py-2.5 pr-4 font-mono text-[13px] text-ink-2 [overflow-wrap:anywhere]">{r.file}</td>
                      <td className="py-2.5 pr-4 text-[14px] text-ink">{r.now}</td>
                      <td className="py-2.5 text-[14px] text-ink-3">
                        {r.detent ? (
                          <>
                            <Link href={r.detent.href} className={`${A} text-ink`}>
                              {r.detent.name}
                            </Link>{' '}
                            <span className="whitespace-nowrap">{r.detent.pro ? '· Pro' : '· Free'}</span>
                          </>
                        ) : (
                          <span aria-label="None">–</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>

            <Section id="changed" title="What changed">
              <p className={P}>
                The AI Elements repository now carries a notice that the project is moving to shadcn/ui and will be deprecated at the end of November 2026.
                <Note n={2} /> The patterns now live in the shadcn/ui docs, rebuilt on shadcn/ui components such as Trace, Code Block and Message Scroller.
              </p>
              <p className={P}>
                Most files have a direct replacement: <Code>message.tsx</Code> becomes Message, <Code>conversation.tsx</Code> becomes Chat, <Code>prompt-input.tsx</Code> becomes Prompt Input,{' '}
                <Code>confirmation.tsx</Code> becomes Confirmation, and so on. The full table is on the{' '}
                <Out href="https://ui.shadcn.com/docs/ai-elements#what-replaces-each-element">shadcn/ui AI Elements page</Out>.
              </p>
            </Section>

            <Section id="migrate" title="Do you have to migrate?">
              <p className={P}>
                No. shadcn/ui says so directly: the code was copied into your project, it is yours, and it keeps working.
                <Note n={1} /> Nothing is fetched at runtime, so the deprecation can’t break a build.
              </p>
              <p className={P}>
                <Lead>Move a file when you are already changing it.</Lead> If you are about to restyle the chat, add a tool view or fix a bug in <Code>queue.tsx</Code>, that is the cheap moment to move it onto
                the shadcn/ui version, so your components share one set of building blocks.
              </p>
              <p className={P}>
                <Lead>Leave it when it works and nobody touches it.</Lead> A deprecated file that never changes costs nothing.
              </p>
            </Section>

            <Section id="move" title="Moving one file">
              <p className={P}>
                Each pattern page in the shadcn/ui docs has a migration prompt. You paste it into your coding agent, and it rebuilds that file in <Code>components/ai-elements</Code> on shadcn/ui components
                while keeping every export and its props, so the code that imports it doesn’t change.
                <Note n={1} />
              </p>
              <p className={P}>
                Do one file per change, run the app, and check the states that matter for that file: streaming, empty, error. A rebuilt file that looks right while idle can still break mid-stream.
              </p>
            </Section>

            <Section id="gaps" title="What was not rebuilt">
              <p className={P}>
                shadcn/ui did not rebuild 23 of the files, seven of them the React Flow canvas pieces, because few people used them. Your copies keep working, and the docs suggest which shadcn/ui parts to build each one from.
                <Note n={3} /> If you depend on one, these are your options:
              </p>
              <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {GAPS.map((g) => (
                  <li key={g.file} className="py-5">
                    <p className="font-mono text-[13.5px] text-ink [overflow-wrap:anywhere]">{g.file}</p>
                    <p className="mt-2 text-[15px] leading-[24px] text-ink-2">
                      <span className="text-ink-3">Build it from </span>
                      {g.build}.
                    </p>
                    {g.ready && (
                      <p className="mt-1 text-[15px] leading-[24px] text-ink-2">
                        <span className="text-ink-3">Or use </span>
                        {g.ready}.
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              <p className={P}>
                The audio pieces are the ones most chat apps need again, for voice replies. Detent’s Voice note installs with the shadcn CLI like any other registry item:
              </p>
              <Snippet code={INSTALL} html={install} />
              <Snippet code={VOICE} html={voice} />
              <p className={P}>
                It works without an audio file too: give it the word timings and it plays on a timer, which is how the demo on its page runs.
              </p>
            </Section>

            <Section id="new" title="Starting a new project">
              <p className={P}>
                <Lead>For a chatbot, start from shadcn/ui.</Lead> The shadcn/ui AI Elements patterns and its chatbot template are free, maintained by the shadcn/ui team and built on the AI SDK.
                <Note n={1} /> This is the default choice now that the old library is deprecated.
              </p>
              <p className={P}>
                <Lead>For a full chat runtime, look at assistant-ui.</Lead> It handles threads, history, editing and branching for you, where AI Elements gives you components and leaves state to you.
              </p>
              <p className={P}>
                <Lead>For finished agent screens, look at a component library.</Lead> Detent ships whole pieces with their motion and states worked out: a{' '}
                <Link href="/components/diff" className={A}>
                  Diff review
                </Link>{' '}
                for code an agent wants to change (free), a{' '}
                <Link href="/components/prompt" className={A}>
                  Prompt box
                </Link>{' '}
                (free), and an{' '}
                <Link href="/blocks/agent-chat" className={A}>
                  Agent chat
                </Link>{' '}
                with tool approvals (Pro). They install with the shadcn CLI, so they sit beside shadcn/ui patterns without conflict. For approvals specifically, see{' '}
                <Link href="/guides/human-in-the-loop-approvals" className={A}>
                  Agents that ask first
                </Link>
                .
              </p>
              <p className={P}>
                <Lead>Comparing all of them?</Lead> The{' '}
                <Link href="/guides/ai-elements-alternatives" className={A}>
                  AI Elements alternatives
                </Link>{' '}
                guide puts eight libraries side by side, with price, licence, AI SDK support and what each covers.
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
                  1. <Out href="https://ui.shadcn.com/docs/ai-elements#migrating-from-ai-sdk-elements">shadcn/ui, Migrating from AI SDK Elements</Out>. Checked Dec 2, 2026.{' '}
                  <a href="#ref-1" className={A} aria-label="Back to the text">
                    ↩
                  </a>
                </li>
                <li id="note-2" className="scroll-mt-28">
                  2. <Out href="https://github.com/vercel/ai-elements">vercel/ai-elements README</Out>, and the banner on <Out href="https://elements.ai-sdk.dev/">elements.ai-sdk.dev</Out>. Checked Dec 2, 2026.{' '}
                  <a href="#ref-2" className={A} aria-label="Back to the text">
                    ↩
                  </a>
                </li>
                <li id="note-3" className="scroll-mt-28">
                  3. <Out href="https://ui.shadcn.com/docs/ai-elements#elements-without-a-replacement">shadcn/ui, Elements without a replacement</Out>. Checked Dec 2, 2026.{' '}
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
