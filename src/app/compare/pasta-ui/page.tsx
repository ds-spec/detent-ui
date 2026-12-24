import type { Metadata } from 'next'
import { COUNTS } from '@/catalog/counts'
import { PLANS } from '@/catalog/pro'
import { page } from '@/site/seo'
import { Code, Compare, In, Lead, P, Ref } from '../Compare'
import type { ComparePage } from '../Compare'

/* For "Pasta UI alternative" and "Pasta UI vs ...". Facts about Pasta UI were read on its site, docs, registry, Pro
   pricing and GitHub on Dec 22 2026 (notes 1-7). The code was type-checked and rendered on that day with Pasta's tool
   approval and Detent's tool call installed from their registries; codeNote says what was mocked. */

const PATH = '/compare/pasta-ui'
const TITLE = 'Pasta UI vs Detent: AI Agent Components Compared (2026)'
const DESC = 'Pasta UI is 54 free agent components plus Pro blocks; Detent is agent pieces and whole screens. When to choose each, how to use both, with prices and sources.'
const [pro] = PLANS

const CODE = `// app/chat/ToolPart.tsx
'use client'
import { getToolName, type DynamicToolUIPart, type ToolUIPart } from 'ai'
import type { UseChatHelpers } from '@ai-sdk/react'
import { ToolApproval } from '@/components/ai/tool-approval'
import { ToolCall } from '@/components/detent/components/tool-call/ToolCall'

type Part = ToolUIPart | DynamicToolUIPart
type Respond = UseChatHelpers<any>['addToolApprovalResponse']

export function ToolPart({ p, respond }: { p: Part; respond: Respond }) {
  // Waiting on a person: Pasta's permission gate, answered with AI SDK 7's approval response
  if (p.state === 'approval-requested') {
    return (
      <ToolApproval
        tool={getToolName(p)}
        description="Wants to run"
        command={JSON.stringify(p.input)}
        onAllow={() => respond({ id: p.approval.id, approved: true })}
        onDeny={() => respond({ id: p.approval.id, approved: false })}
      />
    )
  }
  // Everything after: Detent's tool call line
  const failed = p.state === 'output-error' || p.state === 'output-denied'
  return (
    <ToolCall
      tool={getToolName(p)}
      running="Running"
      done="Done"
      failed={p.state === 'output-denied' ? 'Not run' : 'Failed'}
      state={failed ? 'error' : p.state === 'output-available' ? 'done' : 'running'}
      error={p.state === 'output-error' ? p.errorText : undefined}
    />
  )
}`

const C: ComparePage = {
  path: PATH,
  title: TITLE,
  them: 'Pasta UI',
  checked: { date: 'Dec 22, 2026', iso: '2026-12-22' },
  lede: 'Both are React libraries for AI agent interfaces, both have a free MIT part and a paid Pro, and both install with the shadcn CLI. They put their weight in different places: Pasta in a wide free set of agent parts, Detent in whole agent screens.',
  answer: (
    <>
      Pasta UI is a free, MIT-licensed set of 54 React components for AI agent interfaces: conversations, tool calls and approvals, background runs, cost and context meters, and rich outputs.
      Its Pro adds marketing, dashboard and AI workspace blocks for $199 once or $149 a year. Detent is components and whole screens for AI products, with Pro at ${pro.price} once: an agent chat
      wired to the AI SDK’s approvals, a support inbox, an agent dashboard, evals and code review, each with every state. Pick Pasta for the most free agent parts, Detent for finished agent
      screens. Both take plain props, so you can mix them.
    </>
  ),
  what: (
    <>
      <p className={P}>
        Pasta UI describes itself as beautifully crafted interfaces for AI agents
        <Ref n={1} />. Its catalogue lists 54 open-source components, installed with the shadcn CLI
        <Ref n={2} />, across conversation, tools and execution, agent activity, runs and operations, coordination, rich output and developer pieces. Among them are a tool timeline, tool approval,
        plan approval card, permission grant, background runs and inbox, job progress, cost meter, context breakdown, quota banner, memory and a file diff
        <Ref n={2} />. The free library is MIT
        <Ref n={3} />, and its <Code>@pastaui</Code> namespace is in the official shadcn registry directory
        <Ref n={4} />.
      </p>
      <p className={P}>
        Pasta UI Pro is $199 once (marked as a launch price) or $149 a year, and covers every Pro component and future release, unlimited projects and client work, and installs from a private
        registry
        <Ref n={5} />. Its blocks include hero, pricing, FAQ and other marketing sections, a dashboard, sidebar and table, and AI blocks such as an agent workspace, chat and composers
        <Ref n={6} />. The components are built on Base UI with Tailwind v4 and React 19
        <Ref n={7} />, and take plain props and callbacks; none depends on an AI SDK
        <Ref n={4} />.
      </p>
    </>
  ),
  detent: (
    <>
      <p className={P}>
        Detent is a React component library for AI products, installed with the shadcn CLI as source in your repo. Each piece takes plain props and ships its motion and its loading, empty and
        error states, so it works with the AI SDK, LangGraph or your own backend.
      </p>
      <p className={P}>
        {COUNTS.free} of its {COUNTS.components} components are free under MIT, among them the <In href="/components/tool-call">tool call</In>,{' '}
        <In href="/components/agent-status">agent status</In>, <In href="/components/prompt">prompt box</In> and <In href="/components/diff">diff review</In>.{' '}
        <In href="/pro">Detent Pro</In> is ${pro.price} once and adds the run trace, cost ticker and agent wallet, {COUNTS.proBlocks} whole screens such as an{' '}
        <In href="/blocks/agent-chat">agent chat</In> with tool approvals and a <In href="/blocks/support-inbox">support inbox</In>, and {COUNTS.templates} app templates. Every Pro screen can be
        tried live before buying.
      </p>
    </>
  ),
  chooseThem: [
    <>
      <Lead>You want more agent parts for free.</Lead> Background runs, a background inbox, job progress, cost and context meters, a quota banner, memory and schedule cards are all in Pasta’s
      MIT set; several of those are Pro in Detent or not there.
    </>,
    <>
      <Lead>You want marketing blocks in the same Pro.</Lead> Pasta Pro carries hero, pricing, testimonials, FAQ and many more landing sections next to its app blocks.
    </>,
    <>
      <Lead>You’d rather pay yearly, or want a refund window.</Lead> Pasta offers $149 a year beside lifetime, and will refund within 14 days if something is genuinely wrong. Detent Pro sales
      are final.
    </>,
    <>
      <Lead>Your project is on Base UI.</Lead> Pasta’s components are built on it.
    </>,
  ],
  chooseDetent: [
    <>
      <Lead>You want finished agent screens.</Lead> Detent’s blocks are whole views with every state: an agent chat wired to the AI SDK’s tool approvals, a support inbox, an agent dashboard,
      evals and code review.
    </>,
    <>
      <Lead>You want to start from an app:</Lead> {COUNTS.templates} templates, among them a whole <In href="/templates/detent">agent workspace</In> with sessions, approvals and diff review.
    </>,
    <>
      <Lead>You want to pay once, for less.</Lead> Detent Pro is ${pro.price} once with every update for life, against $199 for Pasta’s lifetime plan.
    </>,
    <>
      <Lead>Charts are part of the product.</Lead> Detent has charts that say what changed, such as a revenue bridge and an ask-your-data chart.
    </>,
  ],
  together: (
    <p className={P}>
      Both take plain props, so one AI SDK tool part can go to either. A simple split: Pasta’s tool approval while a call waits on a person, answered with the AI SDK’s{' '}
      <Code>addToolApprovalResponse</Code>, and Detent’s tool call line once it runs, with “Not run” when the person said no. Pasta’s “Always allow” passes <Code>remember</Code> to your
      handler; storing that choice is up to you.
    </p>
  ),
  code: CODE,
  codeNote: {
    date: 'Dec 22, 2026',
    real: (
      <>
        This file, unchanged, type-checks against ai 7.1.17, @ai-sdk/react 4.0.213, React 19.2.4 and TypeScript 5.9 with Pasta’s tool approval and Detent’s free tool call installed from their
        registries. It renders a waiting call as Pasta’s gate (“Allow once”, “Always allow”, “Deny”, with the input) and a denied call as Detent’s line reading “Not run”.
      </>
    ),
    mocked: <>The tool parts and the response. Hand-written AI SDK parts stood in for a model, and the approval handler was a stub, so no chat or request ran.</>,
    untested: <>Clicking the buttons, a real useChat session and the server side of the approval.</>,
  },
  table: [
    ['What it is', 'Agent components, plus Pro blocks', 'Components, whole screens and templates for AI products'],
    ['Free part', '54 components, MIT', `${COUNTS.free} components and ${COUNTS.freeBlocks} website blocks, MIT`],
    ['Whole agent screens', 'AI workspace, chat and composer blocks in Pro', `${COUNTS.proBlocks} screens in Pro, every state`],
    ['Templates', 'Not listed', `${COUNTS.templates}`],
    ['Marketing blocks', 'Many, in Pro', `${COUNTS.freeBlocks} free website blocks and a landing template`],
    ['Agent frameworks', 'Any; plain props', 'Any; plain props. Pro chat uses the AI SDK'],
    ['Primitives', 'Base UI', 'Its own, on your shadcn theme'],
    ['Install', 'shadcn CLI, @pastaui namespace', 'shadcn CLI, source in your repo'],
    ['Pro price', '$199 once or $149 a year', `$${pro.price} once`],
    ['Refunds', 'Within 14 days if genuinely wrong', 'Sales are final'],
    ['GitHub', '8 stars; last push Oct 16, 2026', '153 stars; updated most weeks'],
  ],
  faq: [
    {
      q: 'Is Pasta UI free?',
      a: 'The 54 components are free under MIT. Pasta UI Pro, with its blocks, is $199 once or $149 a year.',
    },
    {
      q: 'Does Pasta UI work with the Vercel AI SDK?',
      a: 'Yes, by mapping. Its components take plain props and callbacks and don’t depend on an AI SDK, so you pass a tool part’s fields yourself, as the code on this page does.',
    },
    {
      q: 'Is Detent a Pasta UI alternative?',
      a: 'For whole agent screens and templates, yes, and Pro costs less once. For the widest free set of agent parts and for marketing blocks, Pasta has more. The two can be used together.',
    },
    {
      q: 'Which is cheaper, Pasta UI Pro or Detent Pro?',
      a: `Detent Pro is $${PLANS[0].price} once. Pasta UI Pro is $199 once or $149 a year, as published on December 22, 2026.`,
    },
  ],
  notes: [
    { href: 'https://pastaui.com/', name: 'Pasta UI homepage' },
    { href: 'https://pastaui.com/docs/component', name: 'Pasta UI components (count and categories)' },
    { href: 'https://github.com/syeddhasnainn/pastaui', name: 'Pasta UI on GitHub (licence, stars)' },
    { href: 'https://ui.shadcn.com/r/registries.json', name: 'shadcn registry directory (@pastaui) and Pasta’s registry' },
    { href: 'https://pro.pastaui.com/pricing', name: 'Pasta UI Pro pricing' },
    { href: 'https://pro.pastaui.com/', name: 'Pasta UI Pro blocks' },
    { href: 'https://github.com/syeddhasnainn/pastaui/blob/main/package.json', name: 'Pasta UI package.json (Base UI, React, Tailwind)' },
  ],
  next: [
    { label: 'Try the free tool call', href: '/components/tool-call' },
    { label: 'Agent chat with approvals', href: '/blocks/agent-chat' },
    { label: 'Kanshō vs Detent', href: '/compare/kansho' },
  ],
}

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

export default function ComparePastaUi() {
  return <Compare c={C} />
}
