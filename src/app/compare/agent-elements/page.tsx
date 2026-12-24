import type { Metadata } from 'next'
import { COUNTS } from '@/catalog/counts'
import { PLANS } from '@/catalog/pro'
import { page } from '@/site/seo'
import { Code, Compare, In, Lead, P, Ref } from '../Compare'
import type { ComparePage } from '../Compare'

/* For "Agent Elements alternative" and "Agent Elements vs ...". Facts about 21st.dev's Agent Elements were read on its
   site, docs, registry and GitHub on Dec 22 2026 (notes 1-6). The code was type-checked and rendered on that day with
   Agent Elements' chat and Detent's tool call installed from their registries; codeNote says what was mocked. */

const PATH = '/compare/agent-elements'
const TITLE = 'Agent Elements vs Detent: AI Agent Chat UI Compared (2026)'
const DESC = '21st.dev’s Agent Elements is a free agent chat with coding-agent tool cards; Detent is agent pieces and whole screens. When to choose each, and how to use both.'
const [pro] = PLANS

const CODE = `// app/chat/Chat.tsx
'use client'
import { useChat } from '@ai-sdk/react'
import { AgentChat } from '@/components/agent-elements/agent-chat'
import type { CustomToolRendererProps } from '@/components/agent-elements/types'
import { ToolCall } from '@/components/detent/components/tool-call/ToolCall'

// Agent Elements calls this for tool parts named mcp__user-tools__refund
export function Refund({ input, output, status }: CustomToolRendererProps) {
  const { amount, customer } = input as { amount: number; customer: string }
  return (
    <ToolCall
      tool="Stripe"
      running="Refunding"
      done="Refunded"
      target={\`$\${amount.toFixed(2)} to \${customer}\`}
      state={status === 'error' ? 'error' : status === 'success' ? 'done' : 'running'}
      output={output ? [['refund', String((output as { refundId: string }).refundId)]] : undefined}
    />
  )
}

export default function Chat() {
  const { messages, status, sendMessage, stop } = useChat()
  return (
    <AgentChat
      messages={messages}
      status={status}
      onSend={({ content }) => sendMessage({ text: content })}
      onStop={stop}
      toolRenderers={{ refund: Refund }}
    />
  )
}`

const C: ComparePage = {
  path: PATH,
  title: TITLE,
  them: 'Agent Elements',
  checked: { date: 'Dec 22, 2026', iso: '2026-12-22' },
  lede: 'Both are React, both install with the shadcn CLI as source you own, and both draw an agent’s tool calls. Agent Elements is one agent chat with tool cards; Detent is the pieces and screens around agents, chat included.',
  answer: (
    <>
      Agent Elements, by 21st.dev, is a free, MIT-licensed set of 25 components for a Claude Code-style agent chat: one <Code>AgentChat</Code> with a composer, and cards for Bash, edits,
      search, todos, plans, subagents, MCP tools and clarifying questions, typed around the Vercel AI SDK’s messages. Detent is components and whole screens for AI products: a tool call line,
      agent status, run traces, cost, and screens such as an agent chat with approvals, a support inbox and an agent dashboard. For a coding-agent chat out of the box, Agent Elements is closer.
      For the screens around your agents, Detent is. A Detent piece can render a tool inside Agent Elements’ chat.
    </>
  ),
  what: (
    <>
      <p className={P}>
        Agent Elements describes itself as production-ready React components and docs for chat, tools, and AI workflows
        <Ref n={1} />. Its docs list 25 components in four groups: the chat surface (<Code>AgentChat</Code>, message list, markdown), the input (composer, suggestions, model and mode
        pickers, attachments), tool cards (Bash, Edit, Search, Todo, Plan, Subagent, MCP, Question, a generic tool and tool groups) and streaming states
        <Ref n={2} />. Its API is typed around <Code>UIMessage</Code> and <Code>ChatStatus</Code> from the AI SDK, so <Code>useChat</Code> plugs in directly
        <Ref n={2} />. Edit and Bash cards have approval footers, and the plan card can be approved
        <Ref n={3} />.
      </p>
      <p className={P}>
        It is a shadcn registry: each component installs as source, built on Base UI and Motion
        <Ref n={4} />
        <Ref n={5} />. It is MIT and free; the docs say its goal is not to be a framework, and point to 21st.dev’s Agent SDK for a hosted runtime
        <Ref n={2} />. It has no dashboard or page-level blocks
        <Ref n={6} />. Your own tool renderers are used for tools named <Code>mcp__user-tools__&lt;name&gt;</Code>; other names fall back to its generic card, and its built-in names (Bash, Edit,
        TodoWrite and others) use its own cards
        <Ref n={5} />.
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
      <Lead>You’re building a coding agent’s chat.</Lead> Bash, Edit with diffs, Todo, Plan, Subagent and MCP cards are ready, and Claude Code’s tool names map to them without setup.
    </>,
    <>
      <Lead>You want the whole chat in one component.</Lead> <Code>AgentChat</Code> takes <Code>useChat</Code>’s messages and status and draws the thread, composer, empty state and
      errors.
    </>,
    <>
      <Lead>You want clarifying questions in the chat.</Lead> Its question tool asks single, multiple or free-text questions from the input bar.
    </>,
    <>
      <Lead>You want it all free.</Lead> Every component is MIT, with no paid tier.
    </>,
  ],
  chooseDetent: [
    <>
      <Lead>You need screens beyond the chat:</Lead> what each agent is doing, what waits on a person, what ran and what it cost, as an agent dashboard, a support inbox, evals or code review.
    </>,
    <>
      <Lead>Your data isn’t AI SDK messages.</Lead> Detent pieces take plain props, so a LangGraph run, a queue or your own logs drive them as easily.
    </>,
    <>
      <Lead>You want designed tool lines for any tool,</Lead> with a live timer, typical duration, expandable input and output, and errors with a retry, not only coding-agent tools.
    </>,
    <>
      <Lead>You want a starting app:</Lead> {COUNTS.templates} templates, among them a whole <In href="/templates/detent">agent workspace</In> with sessions, approvals and diff review.
    </>,
  ],
  together: (
    <p className={P}>
      Agent Elements can draw your own tools with your own component, so the chat can stay on Agent Elements while a Detent piece draws a tool such as a refund. Name the tool{' '}
      <Code>mcp__user-tools__refund</Code> in your route so its part reaches the renderer. Outside the chat, Detent’s status, run and cost views take plain props from the same data.
    </p>
  ),
  code: CODE,
  codeNote: {
    date: 'Dec 22, 2026',
    real: (
      <>
        This file, unchanged, type-checks against ai 7.1.17, @ai-sdk/react 4.0.213, React 19.2.4 and TypeScript 5.9 with Agent Elements’ chat and Detent’s free tool call installed from their
        registries, and inside a real <Code>AgentChat</Code> it drew the refund part as Detent’s “Refunded $86.40 to Dana”. Agent Elements’ spiral loader needed lottie-react 2; the registry
        doesn’t pin it, and 3.1.2 failed to type-check.
      </>
    ),
    mocked: <>The chat. A hand-written user message and finished refund part stood in for useChat, so no model or request ran.</>,
    untested: <>A real model and route, a running or failed refund in a browser, and styling.</>,
  },
  table: [
    ['What it is', 'An agent chat with tool cards', 'Components, whole screens and templates for AI products'],
    ['Size', '25 components', `${COUNTS.components} components, ${COUNTS.blocks} blocks, ${COUNTS.templates} templates`],
    ['Whole chat in one component', 'Yes, AgentChat', 'Pro agent chat block'],
    ['Coding-agent tool cards', 'Bash, Edit, Search, Todo, Plan, Subagent, MCP', 'A tool call line for any tool; diff review'],
    ['Dashboards, inbox, evals', 'No', 'Yes, in Pro'],
    ['Data shape', 'AI SDK UIMessage and ChatStatus', 'Plain props'],
    ['Approval UI', 'Footers on Edit and Bash, plan approval', 'Free pieces to build it; Pro agent chat with approvals'],
    ['Install', 'shadcn CLI, per component', 'shadcn CLI, per piece'],
    ['Licence', 'MIT', 'Free pieces MIT; Pro is a paid licence'],
    ['Price', 'Free', `Free pieces; Pro $${pro.price} once`],
    ['GitHub', '115 stars; last push Apr 24, 2026', '153 stars; updated most weeks'],
  ],
  faq: [
    {
      q: 'Is Agent Elements free?',
      a: 'Yes. All 25 components are MIT licensed and install from its shadcn registry without an account.',
    },
    {
      q: 'Does Agent Elements work with the Vercel AI SDK?',
      a: 'Yes. Its API is typed around the AI SDK’s UIMessage and ChatStatus, so useChat’s messages and status go straight into AgentChat.',
    },
    {
      q: 'Can I render my own tool in Agent Elements?',
      a: 'Yes, through toolRenderers. The renderer is used for tools named mcp__user-tools__<name>; the code on this page draws such a tool with a Detent component.',
    },
    {
      q: 'Is Detent an Agent Elements alternative?',
      a: 'For screens around agents, such as dashboards, inboxes, runs and cost, yes. For a ready coding-agent chat with Bash and Edit cards, Agent Elements is closer, and the two can be used together.',
    },
  ],
  notes: [
    { href: 'https://agent-elements.21st.dev', name: 'Agent Elements homepage' },
    { href: 'https://agent-elements.21st.dev/docs', name: 'Agent Elements docs: components, AI SDK types, Agent SDK' },
    { href: 'https://agent-elements.21st.dev/docs/edit-tool', name: 'Agent Elements docs: Edit tool approval footer' },
    { href: 'https://agent-elements.21st.dev/docs/installation', name: 'Agent Elements docs: installation' },
    { href: 'https://github.com/21st-dev/agent-elements', name: 'Agent Elements on GitHub (README, stack, licence, tool renderer source)' },
    { href: 'https://agent-elements.21st.dev/r/index.json', name: 'Agent Elements registry index' },
  ],
  next: [
    { label: 'Try the free tool call', href: '/components/tool-call' },
    { label: 'AI tool call UI guide', href: '/guides/ai-tool-call-ui' },
    { label: 'Kanshō vs Detent', href: '/compare/kansho' },
  ],
}

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

export default function CompareAgentElements() {
  return <Compare c={C} />
}
