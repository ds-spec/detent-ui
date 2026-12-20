import type { Metadata } from 'next'
import { COUNTS } from '@/catalog/counts'
import { PLANS } from '@/catalog/pro'
import { page } from '@/site/seo'
import { Code, Compare, In, Lead, P, Ref } from '../Compare'
import type { ComparePage } from '../Compare'

/* For "copilotkit alternatives" and "copilotkit vs ...". Facts about CopilotKit were read on its own site, docs and
   GitHub on Dec 15 2026 (notes 1-6). The code follows its human-in-the-loop docs as written that day (v2 imports); it was
   not run here, and says so. */

const PATH = '/compare/copilotkit'
const TITLE = 'CopilotKit vs Detent: Agent Framework or UI Library? (2026)'
const DESC = 'CopilotKit connects agents to your app; Detent is the UI for agent products. When to choose each, how they fit together, with prices and sources.'
const [pro] = PLANS

const CODE = `// app/support/RefundApproval.tsx
import { useHumanInTheLoop } from '@copilotkit/react-core/v2'
import { z } from 'zod'
import { AgentStatus } from '@/components/detent/components/agent-status/AgentStatus'
import { Button } from '@/components/ui/button'

// Mount once inside <CopilotKitProvider>. CopilotKit pauses the agent;
// Detent and shadcn draw the question.
export function RefundApproval() {
  useHumanInTheLoop({
    name: 'refund',
    description: 'Refund an order. Always ask the person first.',
    parameters: z.object({ amount: z.number(), customer: z.string() }),
    render: ({ args, respond }) => (
      <div>
        <AgentStatus status="waiting" label="Support bot needs you" />
        <p>Refund {'$' + args?.amount?.toFixed(2)} to {args?.customer}</p>
        <Button variant="outline" onClick={() => respond?.({ approved: false })}>Deny</Button>
        <Button onClick={() => respond?.({ approved: true })}>Approve refund</Button>
      </div>
    ),
  })
  return null
}`

const C: ComparePage = {
  path: PATH,
  title: TITLE,
  them: 'CopilotKit',
  checked: { date: 'Dec 15, 2026', iso: '2026-12-15' },
  lede: 'They’re often compared, but they sit at different layers. CopilotKit connects an agent to your app and your users; Detent is the interface those users see. Here is when you need which.',
  answer: (
    <>
      CopilotKit is the layer between your agent and your React app: shared state, generative UI, human-in-the-loop hooks and adapters for LangGraph, CrewAI, Mastra and more, with prebuilt chat
      surfaces and a hosted tier. Detent is a component library for the screens of an AI product: tool calls, approvals, agent status, runs and cost, installed with the shadcn CLI. If you need your
      agent wired into the app, that is CopilotKit. If you need the screens designed, that is Detent. They fit together: CopilotKit asks the question, a Detent piece can draw it.
    </>
  ),
  what: (
    <>
      <p className={P}>
        CopilotKit calls itself the open-source stack for putting AI agents in front of real users
        <Ref n={1} />. The repository is MIT
        <Ref n={1} />. It adds chat, generative UI and human approvals to your frontend with the agent framework you already use
        <Ref n={3} />: LangGraph, CrewAI, Mastra, Pydantic AI, Google ADK, LlamaIndex and others
        <Ref n={3} />. Its <Code>useAgent</Code> hook gives the UI and the agent one shared state
        <Ref n={5} />, and its team is behind AG-UI, the open agent–user interaction protocol
        <Ref n={1} />.
      </p>
      <p className={P}>
        For approvals, <Code>useHumanInTheLoop</Code> registers a tool whose <Code>render</Code> draws the question and calls <Code>respond</Code> with the person’s answer
        <Ref n={4} />. It ships prebuilt chat surfaces, <Code>CopilotChat</Code>, <Code>CopilotSidebar</Code> and <Code>CopilotPopup</Code>
        <Ref n={6} />. The framework is free for non-production use with a renewable 30-day licence, and hosted Intelligence is free to 1,000 interactions a month, then $49 a month for 10,000
        <Ref n={2} />.
      </p>
    </>
  ),
  detent: (
    <>
      <p className={P}>
        Detent is a React component library for AI products, installed with the shadcn CLI as source in your repo. It has no agent runtime, protocol or hosted service: each piece takes plain props, so
        it renders what CopilotKit, the AI SDK or your own backend gives it.
      </p>
      <p className={P}>
        {COUNTS.free} of its {COUNTS.components} components are free under MIT, among them the <In href="/components/tool-call">tool call</In>,{' '}
        <In href="/components/agent-status">agent status</In>, <In href="/components/citation">citation</In> and <In href="/components/prompt">prompt box</In>. <In href="/pro">Detent Pro</In> is $
        {pro.price} once and adds run traces, an agent queue, a cost ticker, an agent wallet and whole screens such as an <In href="/blocks/agent-chat">agent chat</In> with AI SDK tool approvals.
        Every Pro screen can be tried live before buying.
      </p>
    </>
  ),
  chooseThem: [
    <>
      <Lead>Your agent needs to read and change app state.</Lead> CopilotKit’s shared state is built for that; Detent only draws what you pass it.
    </>,
    <>
      <Lead>You use LangGraph, CrewAI, Mastra or another agent framework</Lead> and want it connected to React without writing the transport. Detent has no adapters.
    </>,
    <>
      <Lead>You want a chat surface or a sidebar copilot working today,</Lead> with prebuilt components and a protocol (AG-UI) behind them.
    </>,
    <>
      <Lead>You want hosted analytics and learning from interactions,</Lead> which its Intelligence tier offers. Detent has no hosted service.
    </>,
  ],
  chooseDetent: [
    <>
      <Lead>Your agent layer is already decided</Lead> (the AI SDK, CopilotKit or your own) and what’s missing is the interface: tool calls, approvals, status, runs and cost.
    </>,
    <>
      <Lead>You want screens designed with every state,</Lead> not a hook that leaves the approval UI to you.
    </>,
    <>
      <Lead>You want plain components as source you own,</Lead> through the shadcn CLI, with no runtime or service to adopt.
    </>,
    <>
      <Lead>You want a one-time price</Lead> rather than usage-based pricing for the UI.
    </>,
  ],
  together: (
    <p className={P}>
      CopilotKit decides when to stop and ask; what the question looks like is up to your <Code>render</Code> function
      <Ref n={4} />. That is where a Detent piece fits: the free agent status says who is waiting, a shadcn button answers, and after the call the free tool call line shows what ran.
    </p>
  ),
  code: CODE,
  codeNote: {
    date: 'Dec 15, 2026',
    real: (
      <>
        This component, unchanged, type-checks against @copilotkit/react-core 1.92.1 and React 19, mounts inside a real <Code>CopilotKitProvider</Code>, and its question showed in the real{' '}
        <Code>CopilotChat</Code>. Approve and Deny returned <Code>{'{ approved: true }'}</Code> and <Code>{'{ approved: false }'}</Code> to the agent as the tool result.
      </>
    ),
    mocked: <>The agent. A stub AG-UI agent asked for the refund and read the answer, so no language model, CopilotKit runtime or Intelligence backend was involved.</>,
    untested: (
      <>
        A real model or runtime, and styling. The buttons only send an answer: checking who may approve, and what exactly runs, is the agent’s or server’s job (see the{' '}
        <In href="/guides/ai-agent-approval-ui#enforce">approval guide</In>).
      </>
    ),
  },
  table: [
    ['What it is', 'Agent-to-app framework with chat UI', 'Components and screens for AI products'],
    ['Agent connection', 'Adapters for LangGraph, CrewAI, Mastra and more; AG-UI protocol', 'None; pieces take plain props. Pro chat uses the AI SDK'],
    ['Shared app and agent state', 'Yes (useAgent)', 'No'],
    ['Human-in-the-loop', 'useHumanInTheLoop hook; you render the question', 'Free pieces to draw it; Pro agent chat with approvals'],
    ['Chat UI', 'CopilotChat, CopilotSidebar, CopilotPopup', 'Prompt box, tool call, citation free; agent chat in Pro'],
    ['Agent status, run trace, queue, cost', 'Not in its prebuilt components', 'Status free; trace, queue and cost in Pro'],
    ['Install', 'npm packages', 'shadcn CLI, source in your repo'],
    ['Licence', 'MIT repository; see its pricing page for production plans', 'Free pieces MIT; Pro is a paid licence'],
    ['Price', 'Free for non-production; hosted free to 1,000 interactions, then $49/month', `Free pieces; Pro $${pro.price} once`],
    ['GitHub stars', '39.3k', 'Smaller'],
  ],
  faq: [
    {
      q: 'Is CopilotKit free?',
      a: 'The repository is MIT. CopilotKit’s pricing page says the framework is free for non-production use with a renewable 30-day licence, and hosted Intelligence is free to 1,000 interactions a month, then $49 a month for 10,000.',
    },
    {
      q: 'What is the difference between CopilotKit and Detent?',
      a: 'CopilotKit connects an agent to your app: state, tools, human-in-the-loop and chat. Detent is the interface: components and screens for tool calls, approvals, status, runs and cost. One is the plumbing, the other the screens.',
    },
    {
      q: 'Can I use Detent with CopilotKit?',
      a: 'Yes. CopilotKit’s useHumanInTheLoop takes a render function for the question, and Detent pieces are plain React components, so they can draw it.',
    },
    {
      q: 'What is AG-UI?',
      a: 'An open, event-based protocol for how agents and user interfaces talk, maintained by the team behind CopilotKit. Its docs are at docs.ag-ui.com.',
    },
  ],
  notes: [
    { href: 'https://github.com/CopilotKit/CopilotKit', name: 'CopilotKit on GitHub (README, licence, stars)' },
    { href: 'https://www.copilotkit.ai/pricing', name: 'CopilotKit pricing' },
    { href: 'https://docs.copilotkit.ai', name: 'CopilotKit docs: overview and supported frameworks' },
    { href: 'https://docs.copilotkit.ai/human-in-the-loop', name: 'CopilotKit docs: Human-in-the-loop' },
    { href: 'https://docs.copilotkit.ai/shared-state', name: 'CopilotKit docs: Shared state' },
    { href: 'https://docs.copilotkit.ai/prebuilt-components', name: 'CopilotKit docs: Prebuilt components' },
  ],
  next: [
    { label: 'Try the free agent status', href: '/components/agent-status' },
    { label: 'Six CopilotKit alternatives compared', href: '/guides/copilotkit-alternatives' },
    { label: 'Agent approval UI guide', href: '/guides/ai-agent-approval-ui' },
    { label: 'assistant-ui vs Detent', href: '/compare/assistant-ui' },
  ],
}

export const metadata: Metadata = page({ title: TITLE, absolute: true, description: DESC, path: PATH })

export default function CompareCopilotKit() {
  return <Compare c={C} />
}
