import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { codeToHtml } from 'shiki'
import { guide } from '@/catalog/guides'
import { JsonLd, NAME, crumbs, faqGraph, page, url } from '@/site/seo'
import { SitePage } from '@/site/sheets'
import { Wallpaper } from '@/site/blocks/Wallpaper'
import { Rail } from '../human-in-the-loop-approvals/Rail'
import { Snippet } from '../human-in-the-loop-approvals/Snippet'
import { CONTINUED, GIT_DIFF_VIEW, INSTALL, REVIEW, SWAP } from './code'
import { Demo } from './Demo'

/* A library-choice page, in the guides layout. People searching "react diff viewer" mostly land on a package that no
   longer installs on React 18 or 19, so the answer comes first, then the libraries by what they take (two strings or a
   git patch), then the job none of the results cover: reviewing a change an AI wrote. Every number is from the npm
   registry, the npm downloads API or the library's own README and types, checked on the date below. The cover is the
   free Diff review itself, ready to try. Research and SERP notes: marketing/seo/react-diff-viewer/brief.md. */

const PATH = '/guides/react-diff-viewer'
const G = guide(PATH)
const TITLE = G.title
const H1 = 'React Diff Viewer: 7 Libraries Compared for React 19'
const CHECKED = 'Dec 7, 2026'
/* Versions and weekly downloads are rechecked more often than the features and the render test. */
const NPM_CHECKED = 'Dec 18, 2026'
const LEDE =
  'The original react-diff-viewer was last published in May 2020 and only lists React 15 and 16 as peers. These are the seven diff viewers worth using in React today, sorted by what you give them and what you need them to do.'

/* What shows under the title in search: kept under 155 characters so Google doesn't cut it. */
const DESC = G.description

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

type Lib = {
  id: string
  name: string
  href: string
  input: string
  react19: string
  version: string
  weekly: string
  licence: string
}

/* npm registry and the npm downloads API (Dec 10 to Dec 16, 2026). */
const LIBS: Lib[] = [
  { id: 'original', name: 'react-diff-viewer', href: 'https://github.com/praneshr/react-diff-viewer', input: 'Two strings', react19: 'No, React 15 or 16 only', version: '3.1.1 · May 22, 2020', weekly: '421,942', licence: 'MIT' },
  { id: 'continued', name: 'react-diff-viewer-continued', href: 'https://github.com/Aeolun/react-diff-viewer-continued', input: 'Two strings or objects', react19: 'Yes', version: '4.4.0 · Jul 14, 2026', weekly: '1,504,974', licence: 'MIT' },
  { id: 'react-diff-view', name: 'react-diff-view', href: 'https://github.com/otakustay/react-diff-view', input: 'Unified diff text', react19: 'Yes (>=16.14.0)', version: '3.3.3 · Mar 30, 2026', weekly: '508,366', licence: 'MIT' },
  { id: 'git-diff-view', name: '@git-diff-view/react', href: 'https://github.com/MrWangJustToDo/git-diff-view', input: 'Two files, or file and hunks', react19: 'Yes', version: '0.1.8 · Oct 15, 2026', weekly: '291,098', licence: 'MIT' },
  { id: 'pierre', name: '@pierre/diffs', href: 'https://diffs.com/docs', input: 'Two files, or a patch', react19: 'Yes (18.3.1 or 19)', version: '1.7.3 · Dec 8, 2026', weekly: '7,373,469', licence: 'Apache-2.0' },
  { id: 'editors', name: '@monaco-editor/react', href: 'https://github.com/suren-atoyan/monaco-react', input: 'Two strings', react19: 'Yes', version: '4.7.0 · Feb 13, 2025', weekly: '11,229,680*', licence: 'MIT' },
  { id: 'editors', name: 'react-codemirror-merge', href: 'https://github.com/uiwjs/react-codemirror', input: 'Two strings', react19: 'Yes (>=16.8.0)', version: '4.25.14 · Dec 1, 2026', weekly: '58,228', licence: 'MIT' },
]

/* What each one does out of the box, from its README, types and repository (checked Dec 7, 2026). */
type Feature = { name: string; views: string; highlight: string; large: string; styling: string; commit: string }
const FEATURES: Feature[] = [
  { name: 'react-diff-viewer', views: 'Split and unified', highlight: 'Bring your own (renderContent)', large: 'Folds unchanged lines', styling: 'Emotion', commit: 'Apr 2022' },
  { name: 'react-diff-viewer-continued', views: 'Split and unified', highlight: 'Bring your own (renderContent)', large: 'Folds unchanged lines; diff in a Web Worker; optional virtualization (infiniteLoading)', styling: 'Emotion', commit: 'Jul 2026' },
  { name: 'react-diff-view', views: 'Split and unified', highlight: 'Bring your own, through its token system', large: 'Renders only the hunks in the patch; tokenizing can run in a worker', styling: 'Its own CSS file', commit: 'Mar 2026' },
  { name: '@git-diff-view/react', views: 'Split and unified', highlight: 'Built in (highlight.js)', large: 'Web Worker support', styling: 'CSS file, Tailwind-built or pure', commit: 'Dec 2026' },
  { name: '@pierre/diffs', views: 'Split and unified', highlight: 'Built in (Shiki)', large: 'Folds unchanged lines; optional Virtualizer and worker pool', styling: 'Shiki themes and CSS variables, inside a shadow root', commit: 'Dec 2026' },
  { name: 'Monaco DiffEditor', views: 'Side by side or inline', highlight: 'Built in', large: 'Draws only visible lines; diff computed in a worker', styling: 'Editor themes', commit: 'Dec 2026' },
  { name: 'CodeMirror merge', views: 'Side by side; unified with @codemirror/merge directly', highlight: 'Built in, per language extension', large: 'Draws only visible lines', styling: 'Editor themes and extensions', commit: 'Dec 2026' },
]

/* Our render test (method in the Speed section): medians of 5 fresh page loads, in ms. [ready, longest frame];
   a longest frame of 0 means no frame took 50 ms or more, the browser's threshold for reporting one. */
const SPEED: { name: string; light: [number, number]; pr: [number, number]; heavy: [number, number] }[] = [
  { name: 'react-diff-viewer', light: [9, 0], pr: [86, 86], heavy: [1077, 1077] },
  { name: 'react-diff-viewer-continued', light: [26, 0], pr: [115, 75], heavy: [614, 327] },
  { name: 'react-diff-view', light: [17, 0], pr: [57, 55], heavy: [194, 189] },
  { name: '@git-diff-view/react', light: [70, 0], pr: [638, 608], heavy: [742, 522] },
  { name: '@pierre/diffs', light: [117, 95], pr: [380, 366], heavy: [875, 636] },
  { name: 'Monaco DiffEditor', light: [640, 68], pr: [667, 71], heavy: [886, 66] },
  { name: 'CodeMirror merge', light: [62, 0], pr: [84, 60], heavy: [77, 60] },
]

/* The quick answer, by what you have and what you need. */
const PICK: { have: string; need: string; use: ReactNode }[] = [
  { have: 'Two strings: old and new text, code, JSON or YAML', need: 'A read-only, GitHub-style diff', use: 'react-diff-viewer-continued' },
  { have: 'A unified diff from git diff or an API', need: 'Split and unified views of the patch', use: '@git-diff-view/react or react-diff-view' },
  { have: 'Many files, long files', need: 'Shiki highlighting, virtualization, workers', use: '@pierre/diffs' },
  { have: 'Text people will keep editing', need: 'A diff inside a code editor', use: 'Monaco DiffEditor or CodeMirror merge' },
  {
    have: 'A change an AI agent proposed',
    need: 'Accept or reject each hunk, then apply',
    use: (
      <>
        Pierre’s <Code>diffAcceptRejectHunk</Code>, CodeMirror’s merge controls, or Detent’s Diff review (ours)
      </>
    ),
  },
]

const SECTIONS = [
  { id: 'answer', name: 'Short answer' },
  { id: 'pick', name: 'Which one to use' },
  { id: 'table', name: 'Side by side' },
  { id: 'features', name: 'Features' },
  { id: 'speed', name: 'Render speed' },
  { id: 'original', name: 'react-diff-viewer' },
  { id: 'continued', name: 'react-diff-viewer-continued' },
  { id: 'react-diff-view', name: 'react-diff-view' },
  { id: 'git-diff-view', name: '@git-diff-view/react' },
  { id: 'pierre', name: '@pierre/diffs' },
  { id: 'editors', name: 'Monaco and CodeMirror' },
  { id: 'ai-review', name: 'Reviewing an AI’s change' },
  { id: 'decide', name: 'What decides it' },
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
  dateModified: G.iso,
  author: { '@type': 'Person', name: 'The maker of Detent UI', url: 'https://x.com/next_gendev' },
  publisher: { '@type': 'Organization', name: NAME, url: url('/') },
})

/* The seven as an ItemList too, so search and AI answers can read the names in order. */
const listGraph = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: TITLE,
  itemListElement: LIBS.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: l.name, url: l.href })),
})

/* Shown on the page and sent as FAQPage schema, word for word: the questions people type, answered from the facts above. */
const FAQ = [
  {
    q: 'Does react-diff-viewer work with React 19?',
    a: 'No. react-diff-viewer was last published on May 22, 2020 and lists only React 15 and 16 as peers, so npm install fails on React 18 or 19. Its fork, react-diff-viewer-continued, keeps the same API and supports React 19.',
  },
  {
    q: 'What is the best alternative to react-diff-viewer?',
    a: 'react-diff-viewer-continued if you compare two strings. @git-diff-view/react or react-diff-view if you already have a git patch. @pierre/diffs for large, multi-file diffs with Shiki highlighting. Monaco or CodeMirror when people edit inside the diff.',
  },
  {
    q: 'How do I show a git diff or a file diff in React?',
    a: 'Pass the unified diff text from git diff or your API to react-diff-view, @git-diff-view/react or @pierre/diffs (PatchDiff). They parse the patch, so there is no need to rebuild the old and new strings and diff them again in the browser.',
  },
  {
    q: 'How do I let someone accept or reject an AI agent’s code change in React?',
    a: 'Use a viewer with a verdict per hunk: CodeMirror’s unifiedMergeView with mergeControls, @pierre/diffs with diffAcceptRejectHunk, signoff-ui, or Detent’s free Diff review, which streams lines in, takes Accept or Reject per hunk and hands every verdict to onApply.',
  },
]

const P = 'mt-5 text-[17px] leading-[28px] tracking-[-0.01em] text-[color-mix(in_oklab,var(--ink)_90%,transparent)]'
const A = 'ring-focus rounded-[4px] underline decoration-[var(--line-strong)] underline-offset-[4px] transition-colors duration-150 hover:decoration-ink'

async function paint(code: string) {
  'use cache'
  const lang = code.startsWith('// terminal') ? 'bash' : 'tsx'
  return codeToHtml(code.replace(/^\/\/ \S+\n/, ''), { lang, themes: { light: 'github-light', dark: 'github-dark-default' }, defaultColor: false })
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded-[4px] bg-surface-2 px-1 py-px font-mono text-[14px] [overflow-wrap:anywhere]">{children}</code>
}
const Lead = ({ children }: { children: ReactNode }) => <span className="font-medium text-ink">{children}</span>
const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className={A} target="_blank" rel="noreferrer">
    {children}
  </a>
)
const In = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className={A}>
    {children}
  </Link>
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

function Points({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 space-y-1.5">
      {items.map((t, i) => (
        <li key={i} className="relative pl-4 text-[16px] leading-[26px] text-ink-2 before:absolute before:left-0 before:top-[12px] before:size-1 before:rounded-full before:bg-[var(--line-strong)]">
          {t}
        </li>
      ))}
    </ul>
  )
}

/* You have / you need / use, one row each: three short lines that read on a phone without scrolling sideways. */
/* One block per library: the five facts as label and value, so seven columns never squeeze into 676px. */
function Matrix() {
  const rows: [keyof Feature, string][] = [
    ['views', 'Views'],
    ['highlight', 'Highlighting'],
    ['large', 'Large diffs'],
    ['styling', 'Styling'],
    ['commit', 'Last commit'],
  ]
  return (
    <div className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {FEATURES.map((f) => (
        <dl key={f.name} className="py-5">
          <dt className="font-mono text-[14px] text-ink">{f.name}</dt>
          <dd className="mt-2.5 grid gap-x-6 gap-y-1.5">
            {rows.map(([k, label]) => (
              <div key={k} className="grid gap-x-6 sm:grid-cols-[112px_1fr]">
                <span className="text-[13.5px] text-ink-3">{label}</span>
                <span className="text-[14.5px] leading-[22px] text-ink-2">{f[k]}</span>
              </div>
            ))}
          </dd>
        </dl>
      ))}
    </div>
  )
}

const ms = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(2)} s` : `${n} ms`)
const frame = (n: number) => (n === 0 ? '<50 ms' : ms(n))

/* One row per library, one cell per test: how long until it stopped changing, and its longest frozen frame under it. */
function Speed() {
  const cols: ['light' | 'pr' | 'heavy', string][] = [
    ['light', '500 lines'],
    ['pr', '5,000 lines, small PR'],
    ['heavy', '5,000 lines, rewrite'],
  ]
  return (
    <div className="mt-7 border-y border-[var(--line)]">
      <div className="hidden grid-cols-[1.3fr_1fr_1fr_1fr] gap-4 py-3 text-[13px] text-ink-3 shadow-[0_1px_0_var(--line)] sm:grid">
        <span>Library</span>
        {cols.map(([k, label]) => (
          <span key={k}>{label}</span>
        ))}
      </div>
      <ul className="divide-y divide-[var(--line)]">
        {SPEED.map((r) => (
          <li key={r.name} className="grid gap-x-4 gap-y-2 py-4 sm:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <span className="font-mono text-[13.5px] text-ink [overflow-wrap:anywhere]">{r.name}</span>
            {cols.map(([k, label]) => (
              <span key={k} className="tnum grid grid-cols-[150px_1fr] sm:block">
                <span className="text-[13px] text-ink-3 sm:hidden">{label}</span>
                <span>
                  <span className="block text-[14.5px] text-ink-2">{ms(r[k][0])}</span>
                  <span className={`block text-[13px] ${r[k][1] >= 500 ? 'text-[#b45309]' : 'text-ink-3'}`}>max frame {frame(r[k][1])}</span>
                </span>
              </span>
            ))}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Pick() {
  return (
    <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {PICK.map((p) => (
        <li key={p.have} className="grid gap-1 py-4 sm:grid-cols-[1fr_1fr_1.1fr] sm:items-baseline sm:gap-6">
          <span className="text-[15px] leading-[24px] text-ink-2">{p.have}</span>
          <span className="text-[14px] leading-[22px] text-ink-3">{p.need}</span>
          <span className="text-[15px] leading-[24px] text-ink">{p.use}</span>
        </li>
      ))}
    </ul>
  )
}

/* The facts per library. Six columns don't fit a 676px column, so each library is a row with its facts under the name. */
function Table() {
  return (
    <ul className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {LIBS.map((l) => (
        <li key={l.name} className={`grid gap-x-6 gap-y-1 px-3 py-4 sm:grid-cols-[1.2fr_1fr] ${l.id === 'original' ? 'bg-[color-mix(in_oklab,#d97706_6%,var(--surface))]' : ''}`}>
          <a href={`#${l.id}`} className={`${A} justify-self-start font-mono text-[14px] text-ink [overflow-wrap:anywhere]`}>
            {l.name}
          </a>
          <span className="text-[14px] text-ink-2">{l.input}</span>
          <span className="text-[13.5px] text-ink-3">
            React 19: <span className={l.id === 'original' ? 'text-[#b45309]' : 'text-ink-2'}>{l.react19}</span>
          </span>
          <span className="tnum text-[13.5px] text-ink-3">
            {l.version} · {l.weekly} a week · {l.licence}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default async function GuideReactDiffViewer() {
  const [swap, continued, gitDiffView, install, review] = await Promise.all([paint(SWAP), paint(CONTINUED), paint(GIT_DIFF_VIEW), paint(INSTALL), paint(REVIEW)])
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
              <time dateTime={G.iso}>{G.date}</time>
              <span className="ml-3">{G.topic}</span>
            </p>
            <h1 className="mx-auto mt-6 max-w-[860px] text-balance text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">{H1}</h1>
            <p className="mx-auto mt-7 max-w-[600px] text-balance text-[17px] leading-[28px] text-ink-2">Which ones still install on React 19, which take a git patch, and how to let someone accept or reject a change an AI wrote.</p>
          </header>

          <figure className="relative mx-auto mt-20 grid max-w-[1360px] grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[6px] px-3 py-10 sm:mt-24 sm:px-0 sm:py-16">
            <Wallpaper tone="blue" />
            <div className="relative w-full max-w-[640px] drop-shadow-[0_30px_50px_rgb(0_20_60/0.22)]">
              <Demo />
            </div>
            <figcaption className="relative mt-6 text-balance px-4 text-center text-[13px] leading-[20px] text-[color-mix(in_oklab,white_78%,transparent)]">Detent’s Diff review, which we make. Try it: J and K move, A accepts, R rejects, S switches to split.</figcaption>
          </figure>

          <div className="mx-auto max-w-[676px]">
            <Section id="answer" title="Short answer">
              <p className={P}>
                The original <Code>react-diff-viewer</Code> was last published on May 22, 2020 and only lists React 15 and 16 as peers, so a plain <Code>npm install</Code> fails on React 18 or 19.{' '}
                <Lead>Use the fork, react-diff-viewer-continued, if you compare two strings.</Lead> Use <Lead>@git-diff-view/react</Lead> or <Lead>react-diff-view</Lead> if you already have a git patch.
                Use <Lead>@pierre/diffs</Lead> for large, multi-file diffs with editor-quality highlighting, and <Lead>Monaco or CodeMirror</Lead> when people edit inside the diff.
              </p>
              <p className={P}>
                If an AI agent wrote the change and a person has to accept or reject it hunk by hunk, skip to <a href="#ai-review" className={A}>reviewing an AI’s change</a>.
              </p>
            </Section>

            <Section id="pick" title="Which one to use">
              <Pick />
            </Section>

            <Section id="table" title="The seven, side by side">
              <p className={P}>
                A viewer for git output and a viewer for two strings do different jobs. If your backend already returns a patch, pick one that parses patches and skip computing the diff in the browser.
                If you hold the old and new text, pick one that takes strings.
              </p>
              <Table />
              <p className="mt-4 text-[13.5px] leading-[22px] text-ink-3">
                From the npm registry and the npm downloads API (Dec 10 to Dec 16), checked {NPM_CHECKED}. Download counts include installs pulled in by other packages, so treat them as a rough signal of use.
                *The Monaco count is for the whole editor package, most of which is not used for diffs.
              </p>
            </Section>

            <Section id="features" title="What each one does out of the box">
              <p className={P}>
                All seven ship TypeScript types, and each can show a change side by side or in one column (for CodeMirror, the one-column view needs <Code>@codemirror/merge</Code> directly). They
                differ in whether highlighting is built in, how they cope with long files, and how you style them.
              </p>
              <Matrix />
              <p className="mt-4 text-[13.5px] leading-[22px] text-ink-3">From each library’s README, type definitions and repository, checked {CHECKED}. Last commit is on the default branch of the repository.</p>
            </Section>

            <Section id="speed" title="How fast each one renders: our test">
              <p className={P}>
                No page we found measures these libraries against each other, so we did. Each library rendered the same TypeScript file (a slice of TypeScript’s own <Code>lib.dom.d.ts</Code>) in
                split view, set up the way its README’s quick start shows. Three cases: 500 lines with 12 changed hunks, 5,000 lines with 125 hunks (about 260 changed lines, like an ordinary pull
                request), and 5,000 lines where every fourth line changed (about 2,560 changed lines, like a rewrite).
              </p>
              <p className={P}>
                The top number is how long until the diff stopped changing on screen. The one under it, max frame, is the longest single frame the page was frozen for, which is what a person feels as a hang.
              </p>
              <Speed />
              <p className={P}>
                <Lead>For a normal pull request, all seven are fine.</Lead> The slowest frozen frame at 5,000 lines was about 0.6 seconds, and most stayed under 0.1.
              </p>
              <p className={P}>
                <Lead>For large rewrites, the editors win.</Lead> Monaco and CodeMirror only draw the lines on screen, so they never froze the page for more than about 70 ms. The original{' '}
                <Code>react-diff-viewer</Code> froze for just over a second while it built about 70,000 elements. react-diff-view stayed under 0.2 seconds because it renders only the hunks it is given.
              </p>
              <p className={P}>
                <Lead>Highlighting costs time.</Lead> @git-diff-view/react and @pierre/diffs highlight every line by default; the first three libraries render plain text unless you add it. Monaco’s
                number includes its worker computing the diff, which is why it is slower to finish but barely freezes the page. We used each library’s defaults, so we did not turn on Pierre’s
                Virtualizer or worker pool, or git-diff-view’s worker; those exist for exactly this case.
              </p>
              <p className="mt-4 text-[13.5px] leading-[22px] text-ink-3">
                Method: production build (Vite 8, React 19.3), each library’s code loaded before timing, then timed from <Code>root.render</Code> to the last DOM change, with frozen frames from the
                browser’s Long Animation Frames API. Median of 5 fresh page loads per case, in headless Chromium 158 on an Apple M4 with 16 GB, on {CHECKED}. Your numbers will differ with
                hardware and setup; the order is the useful part.
              </p>
            </Section>

            <Section id="original" title="react-diff-viewer: why it breaks on new React">
              <p className={P}>
                It still gets about 422,000 downloads a week, but its last release is 3.1.1, and its <Code>peerDependencies</Code> allow only <Code>react</Code> and <Code>react-dom</Code> 15 or 16. On
                npm 7 and later, installing it into a React 19 app stops with an <Code>ERESOLVE</Code> error unless you pass <Code>--legacy-peer-deps</Code>. The repository is not archived; its last commit
                was in April 2022.
              </p>
              <p className={P}>
                Forced in with that flag, it still rendered on React 19.3 in our test below. So today the problem is the install and the lack of updates: every future React or Emotion change is yours
                to absorb.
              </p>
              <p className={P}>You don’t have to rewrite anything to leave it. The fork keeps the same component and props:</p>
              <Snippet code={SWAP} html={swap} />
            </Section>

            <Section id="continued" title="react-diff-viewer-continued">
              <p className={P}>The maintained fork of the original, by Aeolun. Version 4.4.0 lists React 15 through 19 as peers.</p>
              <Snippet code={CONTINUED} html={continued} />
              <Points
                items={[
                  <>
                    <Lead>Input:</Lead> <Code>oldValue</Code> and <Code>newValue</Code> as strings, or objects with <Code>DiffMethod.JSON</Code>.
                  </>,
                  <>
                    <Lead>Added since the original:</Lead> <Code>DiffMethod.JSON</Code> and <Code>DiffMethod.YAML</Code>, which compare structure instead of raw text; diffing in a Web Worker (off with{' '}
                    <Code>disableWorker</Code>); virtualized rows with <Code>infiniteLoading</Code>; a summary bar with the change count.
                  </>,
                  <>
                    <Lead>Styling:</Lead> Emotion, with style variables for light and dark. In an all-Tailwind app that adds a CSS-in-JS runtime you may not want.
                  </>,
                  <>
                    <Lead>Highlighting:</Lead> none built in. Pass a <Code>renderContent</Code> function and highlight each line with Prism, Shiki or anything else.
                  </>,
                ]}
              />
              <p className={P}>
                It also answers the common question of how to diff two JSON objects the way diffchecker does: pass both objects with <Code>compareMethod={'{DiffMethod.JSON}'}</Code>.
              </p>
            </Section>

            <Section id="react-diff-view" title="react-diff-view">
              <p className={P}>
                A small core for rendering <Lead>git unified diffs</Lead>. You pass the output of <Code>git diff</Code> through its <Code>parseDiff</Code>, then render each file with <Code>Diff</Code> and{' '}
                <Code>Hunk</Code>.
              </p>
              <Points
                items={[
                  'Split and unified views, widgets between lines for code comments, decorations around hunks, and a token system for highlighting and inline word diffs, with Web Worker support.',
                  <>
                    The README recommends generating diffs with <Code>git diff -U1</Code> for the best display.
                  </>,
                  'Its author’s own test of a 2.2 MB diff across 375 files took about 26 seconds to render without lazy rendering, so plan to collapse or lazy-load very large reviews.',
                ]}
              />
              <p className={P}>Pick it when you build a code review screen on top of real git data and want to own the look.</p>
            </Section>

            <Section id="git-diff-view" title="@git-diff-view/react">
              <p className={P}>
                A GitHub-style diff with split and unified modes, syntax highlighting, light and dark themes, SSR and React Server Components support, and Web Workers. It takes both files’ contents or a
                file plus its hunks, so it works from a patch as well as from two strings.
              </p>
              <Snippet code={GIT_DIFF_VIEW} html={gitDiffView} />
              <p className={P}>
                <Lead>In a Tailwind or shadcn project, import the pure stylesheet.</Lead> The default one is built with Tailwind, and the README offers <Code>diff-view-pure.css</Code> to avoid conflicts.
                Lines can carry widgets through <Code>renderWidgetLine</Code>, for comments.
              </p>
            </Section>

            <Section id="pierre" title="@pierre/diffs">
              <p className={P}>
                The newest of the group, first published in December 2025, and the most complete. It renders diffs and plain code with Shiki themes, virtualizes long files, can move highlighting into a
                worker pool, and has an SSR entry, an edit mode and a merge-conflict view. Its React components include <Code>FileDiff</Code>, <Code>MultiFileDiff</Code> and <Code>PatchDiff</Code>, and
                lines can carry annotations you render yourself.
              </p>
              <p className={P}>
                It is the only library here with a helper for reviewing changes: <Code>{"diffAcceptRejectHunk(fileDiff, hunkIndex, 'accept')"}</Code> returns a new diff where that hunk has become plain
                context, and it can target a single change inside a hunk. You still draw the buttons, usually as line annotations.
              </p>
              <p className={P}>Its licence is Apache-2.0, which allows commercial use but asks you to keep the licence and notices.</p>
            </Section>

            <Section id="editors" title="Monaco DiffEditor and CodeMirror merge">
              <p className={P}>When the diff is something people edit, use an editor.</p>
              <Points
                items={[
                  <>
                    <Lead>Monaco</Lead> (<Code>DiffEditor</Code> from <Code>@monaco-editor/react</Code>) gives you VS Code’s diff view: <Code>original</Code>, <Code>modified</Code> and{' '}
                    <Code>language</Code> props, inline or side by side, and revert arrows in the margin (<Code>renderMarginRevertIcon</Code>, on by default in monaco-editor 0.58). By default the wrapper
                    downloads Monaco from a CDN at runtime; to bundle it, pass the npm package to <Code>loader.config({'{ monaco }'})</Code>. It is the heaviest choice here, and on a phone it behaves like
                    a desktop editor.
                  </>,
                  <>
                    <Lead>CodeMirror</Lead> (<Code>@codemirror/merge</Code>, or <Code>react-codemirror-merge</Code> for React) has a side-by-side <Code>MergeView</Code> and a{' '}
                    <Code>unifiedMergeView</Code>. The unified view’s <Code>mergeControls</Code> option draws accept and reject buttons on each changed chunk, and <Code>acceptChunk</Code> and{' '}
                    <Code>rejectChunk</Code> do it from code.
                  </>,
                ]}
              />
            </Section>

            <Section id="ai-review" title="Reviewing a diff an AI agent wrote">
              <p className={P}>
                Most diff viewers answer “what changed?”. When a coding agent proposes a change, the screen also has to answer “do I take it?”, one hunk at a time, and then apply only what was accepted.
                That needs three things a plain viewer doesn’t give you:
              </p>
              <Points
                items={[
                  'A verdict per hunk (accepted, rejected, not looked at yet), with keyboard keys, because reviewers move fast.',
                  'A layout that stays still while the agent is still streaming lines in.',
                  'A way to turn the verdicts back into the final file.',
                ]}
              />
              <p className={P}>Your options, from most to least assembly:</p>
              <Points
                items={[
                  <>
                    <Lead>CodeMirror’s unifiedMergeView</Lead> with <Code>mergeControls</Code>: accept and reject per chunk inside an editor.
                  </>,
                  <>
                    <Lead>@pierre/diffs</Lead> with <Code>diffAcceptRejectHunk</Code> and annotations for the buttons.
                  </>,
                  <>
                    <Lead>
                      <Out href="https://signoff-ui.vercel.app/">signoff-ui</Out>
                    </Lead>
                    : MIT, React 18 and 19, for coding agents inside your own app. It reviews the changed files hunk by hunk and also asks before the agent acts.
                  </>,
                  <>
                    <Lead>Detent’s <In href="/components/diff">Diff review</In></Lead>. Detent is ours, so weigh this one accordingly. It is free, MIT, installs with the shadcn CLI, and it is the
                    panel at the top of this page. Lines stream in, each hunk gets
                    Accept or Reject (<Code>A</Code> and <Code>R</Code>, <Code>J</Code> and <Code>K</Code> to move, <Code>U</Code> to undo), <Code>S</Code> switches unified to split, and{' '}
                    <Code>onApply</Code> hands you every hunk’s verdict. It needs React 19 and Tailwind CSS v4.
                  </>,
                ]}
              />
              <Snippet code={INSTALL} html={install} />
              <p className={P}>
                Detent’s Diff review takes hunks, not raw text. If you have the old and new file, <Code>structuredPatch</Code> from <Out href="https://github.com/kpdecker/jsdiff">jsdiff</Out> (the{' '}
                <Code>diff</Code> package) makes them, and <Code>applyPatch</Code> turns the accepted ones back into a file. We ran these two steps against <Code>diff</Code> 9.0.0 with two hunks in every
                accept and reject combination, and typechecked the component with strict TypeScript:
              </p>
              <Snippet code={REVIEW} html={review} />
              <p className={P}>
                If the agent also opens a pull request and answers review comments with changes, you need a whole screen around the diff. Detent Pro’s <In href="/blocks/code-review">Code review</In> and{' '}
                <In href="/blocks/task-to-merge">Task to merge</In> blocks cover it. For the step before the diff, where an agent has to ask before it acts at all, see{' '}
                <In href="/guides/human-in-the-loop-approvals">human-in-the-loop approvals with the AI SDK</In>.
              </p>
            </Section>

            <Section id="decide" title="Things that decide it quickly">
              <Points
                items={[
                  <>
                    <Lead>Whole files get rewritten</Lead> (formatters, migrations, AI edits across a file): use an editor-based view, react-diff-view, or turn on virtualization; see{' '}
                    <a href="#speed" className={A}>
                      the render test
                    </a>
                    .
                  </>,
                  <>
                    <Lead>Your input is a patch:</Lead> react-diff-view, @git-diff-view/react or @pierre/diffs (<Code>PatchDiff</Code>). Don’t rebuild strings from a patch just to diff them again.
                  </>,
                  <>
                    <Lead>You can’t load scripts from a CDN</Lead> (strict CSP, offline, Electron): point Monaco’s loader at the npm package, or pick any of the others, which bundle normally.
                  </>,
                  <>
                    <Lead>Tailwind and shadcn theming:</Lead> skip Emotion if you don’t want a CSS-in-JS runtime; use the pure CSS build of @git-diff-view/react; Pierre themes through Shiki themes and CSS
                    variables; Detent’s piece uses your shadcn theme tokens.
                  </>,
                  <>
                    <Lead>Very large diffs:</Lead> pick something with virtualization (@pierre/diffs, or react-diff-viewer-continued with <Code>infiniteLoading</Code>) and collapse unchanged lines.
                  </>,
                  <>
                    <Lead>Licence review at your company:</Lead> everything here is MIT except @pierre/diffs, which is Apache-2.0.
                  </>,
                ]}
              />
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
                  1. npm registry metadata and the npm downloads API: <Out href="https://www.npmjs.com/package/react-diff-viewer">react-diff-viewer</Out>,{' '}
                  <Out href="https://www.npmjs.com/package/react-diff-viewer-continued">react-diff-viewer-continued</Out>, <Out href="https://www.npmjs.com/package/react-diff-view">react-diff-view</Out>,{' '}
                  <Out href="https://www.npmjs.com/package/@git-diff-view/react">@git-diff-view/react</Out>, <Out href="https://www.npmjs.com/package/@pierre/diffs">@pierre/diffs</Out>,{' '}
                  <Out href="https://www.npmjs.com/package/@monaco-editor/react">@monaco-editor/react</Out>, <Out href="https://www.npmjs.com/package/react-codemirror-merge">react-codemirror-merge</Out>.
                </li>
                <li>
                  2. READMEs: <Out href="https://github.com/Aeolun/react-diff-viewer-continued">react-diff-viewer-continued</Out>, <Out href="https://github.com/otakustay/react-diff-view">react-diff-view</Out>{' '}
                  (performance test and the <Code>-U1</Code> advice), <Out href="https://github.com/MrWangJustToDo/git-diff-view">git-diff-view</Out> (pure CSS build),{' '}
                  <Out href="https://github.com/suren-atoyan/monaco-react">monaco-react</Out> (CDN loader).
                </li>
                <li>
                  3. <Out href="https://diffs.com/docs">Pierre Diffs docs</Out> (<Code>diffAcceptRejectHunk</Code>), <Out href="https://codemirror.net/docs/ref/#merge">@codemirror/merge reference</Out>{' '}
                  (<Code>mergeControls</Code>, <Code>acceptChunk</Code>, <Code>rejectChunk</Code>), and the monaco-editor 0.58 type definitions (<Code>renderMarginRevertIcon</Code>).
                </li>
                <li>
                  4. <Out href="https://github.com/kpdecker/jsdiff">jsdiff</Out> (<Code>structuredPatch</Code>, <Code>applyPatch</Code>).
                </li>
                <li>Features and the render test checked {CHECKED}; versions and downloads {NPM_CHECKED}. Versions and downloads change; the package’s own page wins if it disagrees with this one.</li>
              </ol>
            </Section>
          </div>
        </article>
      </div>
    </SitePage>
  )
}
