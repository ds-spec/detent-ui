import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { codeToHtml } from 'shiki'
import { guide } from '@/catalog/guides'
import { JsonLd, NAME, crumbs, page, url } from '@/site/seo'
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
const DESC = 'AI Elements moves to shadcn/ui. Your copied code keeps working. What moved, which 23 files were not rebuilt, and what to use instead.'

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

const articleGraph = () => ({
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: TITLE,
  description: LEDE,
  url: url(PATH),
  datePublished: G.iso,
  dateModified: G.iso,
  author: { '@type': 'Person', name: 'The maker of Detent UI', url: 'https://x.com/next_gendev' },
  publisher: { '@type': 'Organization', name: NAME, url: url('/') },
})

const SECTIONS = [
  { id: 'changed', name: 'What changed' },
  { id: 'migrate', name: 'Do you have to migrate?' },
  { id: 'move', name: 'Moving one file' },
  { id: 'gaps', name: 'What was not rebuilt' },
  { id: 'new', name: 'Starting a new project' },
  { id: 'finished', name: 'Finished pieces' },
  { id: 'notes', name: 'Notes' },
]

/* Only the files where Detent ships a real counterpart; everything else is shadcn/ui's to replace. */
const DETENT: { file: string; name: string; href: string; pro?: boolean }[] = [
  { file: 'prompt-input.tsx', name: 'Prompt box', href: '/components/prompt' },
  { file: 'model-selector.tsx', name: 'Model & effort', href: '/components/models' },
  { file: 'audio-player.tsx, transcription.tsx', name: 'Voice note', href: '/components/voicenote' },
  { file: 'confirmation.tsx', name: 'Agent chat, with tool approvals', href: '/blocks/agent-chat', pro: true },
  { file: 'artifact.tsx, canvas.tsx', name: 'Agent canvas', href: '/components/agent-canvas', pro: true },
  { file: 'Not in AI Elements', name: 'Diff review, for code an agent wants to change', href: '/components/diff' },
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
      <div className="relative">
        <aside className="absolute inset-y-0 left-6 hidden w-[200px] 2xl:block">
          <div className="sticky top-28 pt-[560px]">
            <Rail items={SECTIONS} />
          </div>
        </aside>

        <article className="px-5 pb-40 sm:px-6">
          <header className="mx-auto max-w-[909px] pt-24 text-center sm:pt-32">
            <p className="text-[14px] text-ink-3">
              <time dateTime={G.iso}>{G.date}</time>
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
                guide puts six libraries side by side, with price, licence, AI SDK support and what each covers.
              </p>
            </Section>

            <Section id="finished" title="If you want finished pieces instead">
              <p className={P}>
                shadcn/ui covers most files, and for those its version is the one to use. Where you would rather install something with its motion and states already worked out, these are the Detent
                pieces that do the same job. Everything else on the list has no Detent counterpart.
              </p>
              <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {DETENT.map((d) => (
                  <li key={d.file} className="grid gap-1 py-4 sm:grid-cols-[1fr_1.2fr_72px] sm:items-baseline sm:gap-6">
                    <span className="font-mono text-[13.5px] text-ink-2 [overflow-wrap:anywhere]">{d.file}</span>
                    <Link href={d.href} className={`${A} justify-self-start text-[15px] text-ink`}>
                      {d.name}
                    </Link>
                    <span className="text-[13px] text-ink-3">{d.pro ? 'Pro' : 'Free, MIT'}</span>
                  </li>
                ))}
              </ul>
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
