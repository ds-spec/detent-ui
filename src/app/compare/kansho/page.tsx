import type { Metadata } from 'next'
import { COUNTS } from '@/catalog/counts'
import { PLANS } from '@/catalog/pro'
import { page } from '@/site/seo'
import { Code, Compare, In, Lead, P, Ref } from '../Compare'
import type { ComparePage } from '../Compare'

/* For "Kanshō UI alternative" and "Kanshō vs ...", searched with and without the macron. Facts about Kanshō were read on
   its sites, docs, registry and GitHub on Dec 22 2026 (notes 1-7). The code was type-checked and rendered on that day
   with Kanshō's full pack and Detent's tool call installed from their registries; codeNote says what was mocked. */

const PATH = '/compare/kansho'
const TITLE = 'Kanshō vs Detent: React Agent UI Libraries Compared (2026)'
const DESC = 'Kanshō (Kansho UI) is a free kit of 214 agent components; Detent is finished agent screens and pieces. When to choose each, how to use both, with sources.'
const [pro] = PLANS

const CODE = `// app/runs/ToolLog.tsx
import { getToolName, type DynamicToolUIPart, type ToolUIPart } from 'ai'
import { ToolCall } from '@/components/detent/components/tool-call/ToolCall'
import { ToolCallCard } from '@/components/agent/tool-call-card'

type Part = ToolUIPart | DynamicToolUIPart
const ok = (p: Part) => p.state === 'output-available'
const failed = (p: Part) => p.state === 'output-error'

// In the chat: Detent's one-line tool call, with its motion and timer
export function ChatLine({ p }: { p: Part }) {
  return (
    <ToolCall
      tool={getToolName(p)}
      running="Running"
      done="Done"
      state={failed(p) ? 'error' : ok(p) ? 'done' : 'running'}
      error={failed(p) ? p.errorText : undefined}
    />
  )
}

// In the run log: the same part as a Kanshō row with input, output and duration
export function LogRow({ p, ms }: { p: Part; ms?: number }) {
  return (
    <ToolCallCard
      variant="row"
      toolName={getToolName(p)}
      status={failed(p) ? 'error' : ok(p) ? 'success' : p.state === 'output-denied' ? 'skipped' : 'running'}
      durationMs={ms}
      input={p.input as Record<string, unknown>}
      output={ok(p) ? (p.output as Record<string, unknown>) : undefined}
    />
  )
}`

const C: ComparePage = {
  path: PATH,
  title: TITLE,
  them: 'Kanshō',
  checked: { date: 'Dec 22, 2026', iso: '2026-12-22' },
  lede: 'Both are React libraries for the part of an AI product that comes after the chat box, both install with the shadcn CLI, and both take plain props. They differ in how much you get, how you install it, and whether it arrives as pieces or as screens.',
  answer: (
    <>
      Kanshō (also written Kansho UI) is a free, MIT-licensed kit of 214 React components for agent products: tool calls, traces, plans, permissions, memory, cost and sandboxes. It installs as
      one complete pack. Detent is a smaller library of components and whole screens for AI products, installed one piece at a time with the shadcn CLI, with motion and every state worked out.
      If you want the widest free catalogue of agent parts, Kanshō has more. If you want finished screens, such as an agent chat with approvals or a support inbox, Detent has them. The two take
      the same plain data, so they can sit in one app.
    </>
  ),
  what: (
    <>
      <p className={P}>
        Kanshō calls itself open-source UI for the screens after chat
        <Ref n={1} />. Its docs list 214 public components across 230 source files, MIT licensed
        <Ref n={2} />, in eight families: tool calls, reasoning and traces, plans and tasks, permissions and trust, memory and context, monitoring and cost, sandbox and code, and loaders
        <Ref n={2} />. Among them are a tool call card, a trace block, permission and scope-escalation requests, an audit log, a memory conflict resolver, a token budget, cost attribution rows and
        an MCP server list
        <Ref n={3} />.
      </p>
      <p className={P}>
        Its components take plain prop shapes rather than framework objects, and it names the AI SDK, LangGraph and CopilotKit as targets with no adapter layer
        <Ref n={4} />. The registry installs one complete pack with a single shadcn command; individual components aren’t offered as separate installs
        <Ref n={4} />
        <Ref n={5} />. The pack expects React 19, Next.js 16, Tailwind v4 and shadcn/ui on its Radix baseline, and its registry pins <Code>next@16.2.6</Code>
        <Ref n={4} />
        <Ref n={6} />. The code is free; a Figma template that mirrors it is sold separately
        <Ref n={1} />. Example screens (a dashboard, a code agent, a workspace) live in the repo, outside what the registry installs
        <Ref n={4} />.
      </p>
    </>
  ),
  detent: (
    <>
      <p className={P}>
        Detent is a React component library for AI products, installed with the shadcn CLI as source in your repo, one piece at a time. Each piece takes plain props and ships its motion and its
        loading, empty and error states, so it works with the AI SDK, LangGraph or your own backend.
      </p>
      <p className={P}>
        {COUNTS.free} of its {COUNTS.components} components are free under MIT, among them the <In href="/components/tool-call">tool call</In>,{' '}
        <In href="/components/agent-status">agent status</In>, <In href="/components/prompt">prompt box</In> and <In href="/components/diff">diff review</In>.{' '}
        <In href="/pro">Detent Pro</In> is ${pro.price} once and adds the run trace, cost ticker and agent wallet, {COUNTS.proBlocks} whole screens such as an{' '}
        <In href="/blocks/agent-chat">agent chat</In> wired to the AI SDK’s tool approvals, and {COUNTS.templates} app templates. Every Pro screen can be tried live before buying.
      </p>
    </>
  ),
  chooseThem: [
    <>
      <Lead>You want the widest free catalogue.</Lead> 214 components under MIT, with no licence fee, is far more parts than Detent’s free set.
    </>,
    <>
      <Lead>You need the deep agent-ops parts.</Lead> Memory provenance and conflicts, scope escalation, an access ledger, MCP server lists, team handoffs and a capability matrix are in Kanshō;
      Detent doesn’t have most of them.
    </>,
    <>
      <Lead>You want one command for everything.</Lead> The full pack lands with its light and dark theme at once, instead of adding pieces one by one.
    </>,
    <>
      <Lead>Your designers work in Figma.</Lead> Kanshō sells a Figma design system that mirrors the code; Detent has none.
    </>,
  ],
  chooseDetent: [
    <>
      <Lead>You want finished screens, installed.</Lead> Detent’s blocks are whole views with every state: an agent chat with approvals, a support inbox, an agent dashboard, evals and code
      review. Kanshō’s example screens are in its repo, not its registry.
    </>,
    <>
      <Lead>You want only the pieces you use.</Lead> Each Detent piece installs on its own with its own dependencies; Kanshō adds 230 files and its dependency set in one go.
    </>,
    <>
      <Lead>Motion matters to you.</Lead> Detent pieces animate with Motion and respect reduced motion; the tool call has a live timer and labels that change as the call runs.
    </>,
    <>
      <Lead>You want a starting app:</Lead> {COUNTS.templates} templates, among them a whole <In href="/templates/detent">agent workspace</In> with sessions, approvals and diff review.
    </>,
  ],
  together: (
    <p className={P}>
      Both libraries take plain data, so one AI SDK tool part can feed both: a Detent line where the user watches the chat, and a Kanshō row in the run log or audit view. Kanshō’s memory and
      control-plane panels can sit beside Detent’s screens in the same app. Both are styled with Tailwind v4 and their own theme tokens, so expect to align the two themes once.
    </p>
  ),
  code: CODE,
  codeNote: {
    date: 'Dec 22, 2026',
    real: (
      <>
        This file, unchanged, type-checks against ai 7.1.17, React 19.2.4 and TypeScript 5.9 with Kanshō’s full pack (shadcn CLI 4.16.2) and Detent’s free tool call installed from their
        registries, and both components render from it: Detent’s line as “Done” and Kanshō’s row as “readFile 120ms”.
      </>
    ),
    mocked: <>The tool call. A hand-written AI SDK part in the output-available state stood in for a model, so no stream or request ran.</>,
    untested: <>A real model and stream, the running and failed states in a browser, and the two themes side by side.</>,
  },
  table: [
    ['What it is', 'A kit of agent components', 'Components, whole screens and templates for AI products'],
    ['Size', '214 public components', `${COUNTS.components} components, ${COUNTS.blocks} blocks, ${COUNTS.templates} templates`],
    ['Install', 'One complete pack with the shadcn CLI', 'One piece at a time with the shadcn CLI'],
    ['Agent frameworks', 'Any; plain props, no adapter', 'Any; plain props. Pro chat uses the AI SDK'],
    ['Whole screens', 'Example screens in the repo, not in the registry', 'Installed as blocks; Pro'],
    ['Memory, permissions, control plane', 'Yes, many components', 'Approvals, agent wallet and a context ring; no memory or policy views'],
    ['Animation', 'CSS and tw-animate-css', 'Motion, with reduced motion respected'],
    ['Stack', 'React 19, Next.js 16, Tailwind v4, Radix', 'React 19, Tailwind v4, Motion'],
    ['Licence', 'MIT', 'Free pieces MIT; Pro is a paid licence'],
    ['Price', 'Free; Figma template sold separately', `Free pieces; Pro $${pro.price} once`],
    ['GitHub', '6 stars; last push Aug 13, 2026 (v0.3.0)', '153 stars; updated most weeks'],
  ],
  faq: [
    {
      q: 'Is Kanshō UI free?',
      a: 'Yes. All 214 components are MIT licensed with no licence fee. Only its Figma template is paid.',
    },
    {
      q: 'Can I install one Kanshō component at a time?',
      a: 'No. Kanshō’s registry installs one complete pack; its docs say individual components aren’t offered as separate installs. Detent installs each piece on its own.',
    },
    {
      q: 'Does Kanshō work with the Vercel AI SDK?',
      a: 'Yes, by mapping. Its components take plain props, not AI SDK objects, so you pass a tool part’s name, status, input and output yourself, as the code on this page does.',
    },
    {
      q: 'Is Detent a Kanshō alternative?',
      a: 'For screens, yes: Detent installs whole agent views with every state, which Kanshō keeps as repo examples. For breadth of free agent parts, Kanshō has more, and the two can be used together.',
    },
  ],
  notes: [
    { href: 'https://usekansho.com', name: 'Kanshō homepage (tagline, MIT, Figma template)' },
    { href: 'https://usekansho.com/docs', name: 'Kanshō docs: component count and families' },
    { href: 'https://github.com/joeyvansommeren/kansho-ui/blob/main/COMPONENTS.md', name: 'Kanshō COMPONENTS.md (inventory)' },
    { href: 'https://github.com/joeyvansommeren/kansho-ui', name: 'Kanshō on GitHub (README, stack, plain props, pack install, samples)' },
    { href: 'https://components.getkansho.com/components/tool-call', name: 'Kanshō docs: tool call card' },
    { href: 'https://components.getkansho.com/r/kansho.json', name: 'Kanshō registry pack (files and dependencies)' },
    { href: 'https://github.com/joeyvansommeren/kansho-ui/blob/main/CHANGELOG.md', name: 'Kanshō changelog' },
  ],
  next: [
    { label: 'Try the free tool call', href: '/components/tool-call' },
    { label: 'Agent chat with approvals', href: '/blocks/agent-chat' },
    { label: 'Pasta UI vs Detent', href: '/compare/pasta-ui' },
  ],
}

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

export default function CompareKansho() {
  return <Compare c={C} />
}
