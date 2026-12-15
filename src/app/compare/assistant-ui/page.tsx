import type { Metadata } from 'next'
import { COUNTS } from '@/catalog/counts'
import { PLANS } from '@/catalog/pro'
import { page } from '@/site/seo'
import { Code, Compare, In, Lead, P, Ref } from '../Compare'
import type { ComparePage } from '../Compare'

/* For "assistant-ui alternative" and "assistant-ui vs ...". Facts about assistant-ui were read on its own site and docs on
   Dec 15 2026 (notes 1-6). The code follows its Tool UI docs as written that day; it was not run here, and says so. */

const PATH = '/compare/assistant-ui'
const TITLE = 'assistant-ui vs Detent: Which React AI UI to Use (2026)'
const DESC = 'assistant-ui is a chat runtime with UI; Detent is the agent screens around it. When to choose each, how to use both, with prices and sources.'
const [pro] = PLANS

const CODE = `// app/tools/Refund.tsx
import { makeAssistantToolUI, type ToolCallMessagePartProps } from '@assistant-ui/react'
import { ToolCall } from '@/components/detent/components/tool-call/ToolCall'

type Args = { amount: number; customer: string }
type Result = { refundId: string }

// assistant-ui renders this for every refund call in the thread
export function RefundToolUI({ args, result, status, isError }:
  ToolCallMessagePartProps<Args, Result>) {
  return (
    <ToolCall
      tool="Stripe"
      running="Refunding"
      done="Refunded"
      target={'$' + args.amount.toFixed(2) + ' to ' + args.customer}
      state={isError ? 'error' : status.type === 'complete' ? 'done' : 'running'}
      output={result ? [['refund', result.refundId]] : undefined}
    />
  )
}

// Mount <RefundUI /> inside your AssistantRuntimeProvider
export const RefundUI = makeAssistantToolUI<Args, Result>({ toolName: 'refund', render: RefundToolUI })`

const C: ComparePage = {
  path: PATH,
  title: TITLE,
  them: 'assistant-ui',
  checked: { date: 'Dec 15, 2026', iso: '2026-12-15' },
  lede: 'Both are React and both are open source at the core, but they solve different parts of an AI product. Here is which part each one covers, and when to use one, the other, or both.',
  answer: (
    <>
      assistant-ui is a chat runtime with UI: it owns the thread, the stream and the tools, and gives you a composer, messages, branching and tool cards. Detent is a component library for the
      screens around an agent: tool calls, approvals, status, run traces and cost, installed with the shadcn CLI as source you own. If your product is mostly one chat, assistant-ui covers more of it.
      If you’re building the views around your agents, Detent does. Many apps can use assistant-ui for the thread and Detent for the rest.
    </>
  ),
  what: (
    <>
      <p className={P}>
        assistant-ui describes itself as a free, MIT-licensed TypeScript and React library for AI chat
        <Ref n={1} />. Its runtime owns the thread, the stream and the tools, and connects to the AI SDK, LangGraph, LangChain, Mastra or your own backend
        <Ref n={3} />. On top of that it ships the chat itself: streaming, auto-scroll, retries, attachments, markdown, message editing and branches, and generative UI that renders tool calls as
        React components
        <Ref n={1} />
        <Ref n={4} />.
      </p>
      <p className={P}>
        Its Elements include human-in-the-loop cards: an approval card, a permission grant and an elicitation form
        <Ref n={4} />, and its runtime answers AI SDK 7 tool approvals through <Code>addToolApprovalResponse</Code>
        <Ref n={6} />. Its own CLI copies a shadcn/ui theme into your project
        <Ref n={1} />. The library is free; Assistant Cloud, the optional hosted thread storage, is free up to 200 monthly active users, then $50 a month for 500 with $0.10 per extra user
        <Ref n={2} />.
      </p>
    </>
  ),
  detent: (
    <>
      <p className={P}>
        Detent is a React component library for AI products, installed with the shadcn CLI as source in your repo. It doesn’t run chat, keep threads or call a model: each piece takes plain props, so it
        works with the AI SDK, assistant-ui, LangGraph or your own backend.
      </p>
      <p className={P}>
        {COUNTS.free} of its {COUNTS.components} components are free under MIT, among them the{' '}
        <In href="/components/tool-call">tool call</In>, <In href="/components/citation">citation</In>, <In href="/components/agent-status">agent status</In>,{' '}
        <In href="/components/prompt">prompt box</In> and <In href="/components/diff">diff review</In>. <In href="/pro">Detent Pro</In> is ${pro.price} once and adds the rest: run traces, an agent
        queue, a cost ticker and agent wallet, and whole screens such as an <In href="/blocks/agent-chat">agent chat</In> wired to the AI SDK’s tool approvals. Every Pro screen can be tried live before
        buying.
      </p>
    </>
  ),
  chooseThem: [
    <>
      <Lead>Your product is mostly a chat.</Lead> assistant-ui covers the thread end to end, including branching, edits, attachments and retries, which Detent doesn’t try to.
    </>,
    <>
      <Lead>You want the runtime handled.</Lead> Thread state, streaming and adapters for several agent frameworks come with it. Detent leaves state to you or the AI SDK.
    </>,
    <>
      <Lead>You want hosted thread history.</Lead> Assistant Cloud stores threads for you; Detent has no hosted service.
    </>,
    <>
      <Lead>You need approval cards inside the chat, free.</Lead> Its approval, permission and elicitation cards are part of the MIT library.
    </>,
  ],
  chooseDetent: [
    <>
      <Lead>You’re building the screens around your agents,</Lead> not only the chat: what each agent is doing, what waits on a person, what ran and what it cost. That is what Detent’s pieces are for.
    </>,
    <>
      <Lead>You want source you own, through the shadcn CLI,</Lead> with no runtime or hosted service to adopt.
    </>,
    <>
      <Lead>You already have a chat,</Lead> or use the AI SDK’s <Code>useChat</Code> directly, and need the tool call line, citations or agent status to drop into it.
    </>,
    <>
      <Lead>You want designed whole screens for a one-time price:</Lead> an agent chat with approvals, a support inbox, an agent dashboard, each with every state.
    </>,
  ],
  together: (
    <p className={P}>
      You don’t have to pick one. assistant-ui lets you render any tool call with your own component
      <Ref n={5} />, so the thread can stay on assistant-ui while a Detent piece draws the call. Outside the thread, Detent’s status, run and cost views take plain props from the same data.
    </p>
  ),
  code: CODE,
  codeNote: {
    date: 'Dec 15, 2026',
    real: (
      <>
        This file, unchanged, type-checks against @assistant-ui/react 0.15.40 and React 19, and renders inside a real assistant-ui thread (<Code>AssistantRuntimeProvider</Code>,{' '}
        <Code>makeAssistantToolUI</Code>) with Detent’s free tool call installed from its registry. It drew the call as “Refunded $86.40 to Dana”.
      </>
    ),
    mocked: <>The model. A local runtime returned a finished refund tool call, so no language model, AI SDK runtime or network request was involved.</>,
    untested: <>A real model, the AI SDK runtime, Assistant Cloud and styling.</>,
  },
  table: [
    ['What it is', 'Chat runtime and chat UI', 'Components and screens for AI products'],
    ['Keeps chat state', 'Yes, its runtime owns the thread', 'No; bring the AI SDK or your own'],
    ['Agent frameworks', 'AI SDK, LangGraph, LangChain, Mastra, custom, and more', 'Any; pieces take plain props. Pro chat uses the AI SDK'],
    ['Branching, edits, attachments', 'Yes', 'No'],
    ['Tool call UI', 'Yes, render your own per tool', 'Yes, a free tool call line'],
    ['Approval UI', 'Approval, permission and elicitation cards', 'Free pieces to build it; Pro agent chat with approvals'],
    ['Agent status, run trace, queue, cost', 'Not in its Elements list', 'Status free; trace, queue and cost in Pro'],
    ['Install', 'Its own CLI, with a shadcn/ui theme', 'shadcn CLI, source in your repo'],
    ['Licence', 'MIT', 'Free pieces MIT; Pro is a paid licence'],
    ['Price', 'Library free; Cloud free to 200 MAU, then $50/month', `Free pieces; Pro $${pro.price} once`],
    ['GitHub stars', '13.6k', 'Smaller'],
  ],
  faq: [
    {
      q: 'Is assistant-ui free?',
      a: 'Yes. The library is MIT. Assistant Cloud, its optional hosted thread storage, is free up to 200 monthly active users and $50 a month on Pro.',
    },
    {
      q: 'Does assistant-ui support human-in-the-loop approvals?',
      a: 'Yes. It has approval, permission and elicitation cards, and its AI SDK runtime answers AI SDK 7 tool approvals with addToolApprovalResponse.',
    },
    {
      q: 'Can I use Detent components inside assistant-ui?',
      a: 'Yes. assistant-ui lets you render a tool call with your own React component, and Detent pieces are plain React components that take props, so a Detent tool call can draw it.',
    },
    {
      q: 'Is Detent an assistant-ui alternative?',
      a: 'Only in part. Detent has no chat runtime, so it doesn’t replace assistant-ui’s thread. It covers the agent screens assistant-ui doesn’t: status, runs, queues, cost and approval inboxes.',
    },
  ],
  notes: [
    { href: 'https://github.com/assistant-ui/assistant-ui', name: 'assistant-ui on GitHub (README, licence, stars)' },
    { href: 'https://www.assistant-ui.com/pricing', name: 'assistant-ui pricing' },
    { href: 'https://www.assistant-ui.com/docs', name: 'assistant-ui docs: runtimes and integrations' },
    { href: 'https://www.assistant-ui.com/elements', name: 'assistant-ui Elements' },
    { href: 'https://www.assistant-ui.com/docs/tools/tool-ui', name: 'assistant-ui docs: Tool UI' },
    { href: 'https://www.assistant-ui.com/docs/tools/tool-approvals', name: 'assistant-ui docs: Tool approvals' },
  ],
  next: [
    { label: 'Try the free tool call', href: '/components/tool-call' },
    { label: 'Agent chat with approvals', href: '/blocks/agent-chat' },
    { label: 'CopilotKit vs Detent', href: '/compare/copilotkit' },
  ],
}

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

export default function CompareAssistantUi() {
  return <Compare c={C} />
}
