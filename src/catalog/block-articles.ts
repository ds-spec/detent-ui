/* The long read under a block's demo, for the blocks people search for by job ("agent chat ui"). The H1 says the job,
   the block's own name stays as the label above it, and the FAQ is sent as FAQPage data word for word.
   Rendered by src/site/blocks/BlockViewer.tsx, in the markdown copy by src/lib/md/registry.ts.
   Text may use `code` and [links](/path). */

export type BlockArticle = {
  /** the page's H1, in the words people search with */
  heading: string
  /** what it is, in two or three sentences, under the H1 */
  answer: string
  sections: {
    id: string
    title: string
    body: string[]
    list?: { term: string; text: string }[]
    code?: { label: string; text: string }[]
  }[]
  faq: { q: string; a: string }[]
}

const ROUTE = `// app/api/chat/route.ts
import { convertToModelMessages, stepCountIs, streamText, tool, type UIMessage } from 'ai'
import { anthropic } from '@ai-sdk/anthropic'
import { z } from 'zod'

const tools = {
  lookupOrder: tool({
    description: 'Look up an order and where its parcel is.',
    inputSchema: z.object({ orderId: z.string() }),
    execute: async ({ orderId }) => getOrder(orderId), // your code
  }),
  refund: tool({
    description: 'Refund an order to the card it was paid with.',
    inputSchema: z.object({ orderId: z.string(), amount: z.number() }),
    needsApproval: true, // the run stops here until someone says yes
    execute: async ({ orderId, amount }) => refundOrder(orderId, amount), // your code
  }),
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()
  const result = streamText({
    model: anthropic('claude-sonnet-4-5'),
    tools,
    messages: await convertToModelMessages(messages),
    stopWhen: stepCountIs(5),
  })
  return result.toUIMessageStreamResponse({ sendReasoning: true, sendSources: true })
}`

const PAGE = `// app/support/page.tsx
'use client'
import { AgentChat } from '@/components/detent/blocks/chat/AgentChat'
import type { AgentTool } from '@/components/detent/blocks/chat/content'

const tools: Record<string, AgentTool> = {
  lookupOrder: {
    label: 'Look up orders',
    kind: 'search',
    running: (i: { orderId: string }) => \`Looking up order #\${i.orderId}\`,
    done: 'Found the order',
  },
  refund: {
    label: 'Refund orders',
    risk: 'high',
    reason: 'Moves money',
    confirm: (i: { amount: number }) => \`Refund $\${i.amount.toFixed(2)}\`,
    running: 'Refunding',
    done: 'Refunded',
  },
}

export default function Support() {
  return <AgentChat api="/api/chat" assistant="Support" tools={tools} starters={['Where is order #4471?']} />
}`

export const BLOCK_ARTICLES: Record<string, BlockArticle> = {
  'agent-chat': {
    heading: 'AI agent chat UI for React',
    answer:
      'A chat interface for AI agents, built on the AI SDK’s useChat. The answer streams with its reasoning and sources, every tool call draws as a step in a live run beside the thread, and tools that move money or message a customer stop and wait for a yes. It installs with the shadcn CLI as source you own.',
    sections: [
      {
        id: 'parts',
        title: 'What it draws from your stream',
        body: [
          'Point `api` at any route that returns `toUIMessageStreamResponse()` and each part of the AI SDK message lands where a person expects it. Nothing is re-wrapped: the block reads the same parts your own UI would.',
        ],
        list: [
          { term: 'Reasoning', text: 'becomes the live thought above the answer, so a person sees what it is weighing while it works.' },
          { term: 'Tool calls', text: 'become steps under the thought, each saying what it is doing in words, then what it found.' },
          { term: 'Sources', text: 'become numbered citations in the reply, so a claim links to where it came from.' },
          { term: 'The run', text: 'is a live waterfall beside the thread: every model call and tool, with real durations measured as the parts arrive.' },
          { term: 'Tools', text: 'are listed under the run with what each one is doing right now and how long its last call took.' },
        ],
      },
      {
        id: 'states',
        title: 'Every state, designed',
        body: ['A chat that only looks right while idle breaks the first time a tool is slow. Each state below is drawn, and you can pin any of them under the demo to look at it still.'],
        list: [
          { term: 'Empty', text: 'a new chat with the tools it can use and a few starters, so the first message is one press away.' },
          { term: 'Running', text: 'the agent is mid-step; the step says what it is looking up, and the run beside it grows as it goes.' },
          { term: 'Needs approval', text: 'the run stops on a dashed line, and the prompt box steps aside for a card that says what will happen, with the amount, the account and the reasons.' },
          { term: 'Done', text: 'the answer is in with its citations, the run shows where the time went, and follow-ups are offered under it.' },
          { term: 'Error', text: 'the chat route couldn’t be reached; the thread says so plainly where the answer would be, with a retry beside it.' },
        ],
      },
      {
        id: 'wire',
        title: 'Wire it to your AI SDK route',
        body: [
          'The route is ordinary AI SDK code. Mark any tool that should ask first with `needsApproval: true`; the model calls it as usual, and the stream stops at that call until the person answers.',
          'On the page, `tools` describes how each tool reads: what it says while it runs, what it says when it is done, and for risky ones, what the approval card shows.',
        ],
        code: [
          { label: 'Route', text: ROUTE },
          { label: 'Page', text: PAGE },
        ],
      },
      {
        id: 'approvals',
        title: 'Approvals people can trust',
        body: [
          'An approval belongs where the person is already looking. The card takes the prompt box’s place, so it can’t be missed and can’t be scrolled past. Enter approves and Esc denies. Anything that moves money takes a second press that names the amount, so a yes is never an accident.',
          'A no is an answer too. The denial goes back to the model as the tool’s result, and it says what it did instead, rather than stopping in silence. For the full pattern, see [Agents that ask first](/guides/human-in-the-loop-approvals).',
        ],
      },
      {
        id: 'phones',
        title: 'On phones, and in your theme',
        body: [
          'Below 1024px the run folds into a sheet behind one button, and on a phone the thread, the composer and the approval card all fit the width.',
          'It takes your shadcn theme tokens, and `accent` sets the one colour everything else derives from. The source lands in your project, so every line is yours to change.',
        ],
      },
      {
        id: 'free',
        title: 'Free pieces and Pro',
        body: [
          'Agent chat is part of Detent Pro, a one-time purchase, and you can try it live here first. If you are building your own chat, these free pieces (MIT) cover parts of it: the [Prompt box](/components/prompt), the [Tool call](/components/tool-call) line, [Agent status](/components/agent-status) and the [Model picker](/components/models). For every AI agent piece in one place, see [AI agent UI components](/ai-agent-ui).',
        ],
      },
    ],
    faq: [
      {
        q: 'Does this agent chat work with the Vercel AI SDK?',
        a: 'Yes. It runs on the AI SDK’s own useChat and reads the UI message stream, so any route that returns toUIMessageStreamResponse() works, with reasoning, tool calls and sources each drawn by the part built for them.',
      },
      {
        q: 'Which models can it use?',
        a: 'Any model the AI SDK can stream from, such as OpenAI, Anthropic or Google models. The block reads the message stream, not a provider, so changing models is a change to your route only.',
      },
      {
        q: 'How do tool approvals work?',
        a: 'Mark a tool with needsApproval: true in your route. When the model calls it, the run stops and the prompt box becomes an approval card. Enter approves and Esc denies; a denial goes back to the model so it can say what it did instead.',
      },
      {
        q: 'Can I use it with LangGraph or my own backend?',
        a: 'It expects the AI SDK UI message stream, so a backend in another stack can feed it by returning that format from the api route. If you would rather pass data as props, the free Tool call, Agent status and Prompt box components take plain props.',
      },
      {
        q: 'Is the agent chat free?',
        a: 'Agent chat is part of Detent Pro, a one-time purchase with every update after. You can try every state of it live on this page before buying. The Prompt box, Tool call, Agent status and Model picker are free under MIT.',
      },
    ],
  },
  'agent-dashboard': {
    heading: 'AI agent dashboard for React',
    answer:
      'A dashboard for the AI agents you run in production: what happened today in one sentence, runs and failures by hour, run time, cost by model, live logs and spend against your cap. A failed run opens step by step, with a retry you approve. It records straight from the AI SDK and installs with the shadcn CLI as source you own.',
    sections: [
      {
        id: 'shows',
        title: 'What it shows',
        body: ['One page answers the questions a founder asks about their agents each morning: did they work, what broke, and what did it cost.'],
        list: [
          { term: 'Today', text: 'a sentence written from your data: how many runs, how many failed, and on which tool after which deploy.' },
          { term: 'Runs by hour', text: 'failures stacked in red over the hours still to come, with each deploy pinned on the line.' },
          { term: 'Run time', text: 'p95 and p50 against yesterday, with your limit across it. Hover any hour for the numbers.' },
          { term: 'Models and tools', text: 'tokens or cost split by model, and calls and failures by tool, so a bad model or a flaky tool shows itself.' },
          { term: 'Agents', text: 'each one with what it may do on its own, and what it has to ask you first.' },
          { term: 'Logs', text: 'stream in live with search and level filters. New lines wait behind a pill instead of pushing you away.' },
          { term: 'Spend', text: 'the day so far, the pace to midnight against your cap, and where the money went by agent and by model.' },
        ],
      },
      {
        id: 'runs',
        title: 'A failed run, step by step',
        body: [
          'Any run opens in a sheet. Scrub through it in time with the arrow keys and see each step’s tokens and seconds, so the step that failed is plain. A retry says what will change before it runs, and runs only when you approve it.',
        ],
      },
      {
        id: 'wire',
        title: 'Wire it to the AI SDK',
        body: [
          'Register the recorder once and every `generateText` and `streamText` call lands on the dashboard with its model calls, tokens, cost, tool calls and errors. Name each agent with `functionId` where you call the model. One route serves the dashboard’s data and one streams its logs; the full code is in the recipe on this page.',
          'The recorder keeps recent runs in memory, which is enough to try it. For production, save each finished run in `onRecord`, then build the same page from your own records with `toDashboard`.',
        ],
      },
      {
        id: 'states',
        title: 'Every state, designed',
        body: [
          'Loading, empty and error keep the exact layout of the live page, so nothing jumps when data lands, and an error offers Try again in place. Runs and logs are virtualized, so ten thousand rows scroll like ten. Below 900px the side column stacks under the charts, and on a phone the run sheet fills the width.',
        ],
      },
      {
        id: 'free',
        title: 'Free pieces and Pro',
        body: [
          'Agent dashboard is part of Detent Pro, a one-time purchase, and you can try it live here first. For the app your users talk to the agent in, see the [Detent template](/templates/detent) and [Agent chat](/blocks/agent-chat). For every AI agent piece in one place, see [AI agent UI components](/ai-agent-ui), and for the patterns behind them, [AI agent UI patterns](/guides/ai-agent-ui).',
        ],
      },
    ],
    faq: [
      {
        q: 'What should an AI agent dashboard show?',
        a: 'What a founder asks about their agents each morning: how many runs there were and how many failed, on which tool and after which deploy; run time against a limit; tokens or cost by model; each agent and what it may do without asking; live logs; and spend against a daily cap. A failed run should open step by step, with a retry a person approves.',
      },
      {
        q: 'Is there a free or open-source AI agent dashboard?',
        a: 'For your own team, yes. Langfuse (MIT, apart from its enterprise folders) and Helicone (Apache 2.0) are open-source observability tools with their own dashboards for traces, cost and evals, and Arize Phoenix is source-available under the Elastic License 2.0. All three can be self-hosted. This block is for when the dashboard lives inside your product or should be shaped like your own runs. It is in Detent Pro; the Agent status and Metric components that pair with it are free under MIT.',
      },
      {
        q: 'Does the agent dashboard work with the Vercel AI SDK?',
        a: 'Yes. Register its recorder with the AI SDK’s telemetry and every generateText and streamText call is recorded with its model calls, tokens, cost, tool calls and errors. Name each agent with functionId where you call the model.',
      },
      {
        q: 'Do I need a database?',
        a: 'Not to try it: the recorder keeps recent runs in memory. For production, save each finished run in onRecord to the database you already use, and build the dashboard from those records with toDashboard.',
      },
      {
        q: 'Can I use it without the AI SDK?',
        a: 'Yes. The dashboard takes one data prop, so runs from LangGraph, your own agent loop or any tracing tool can fill it once they are shaped as its typed data.',
      },
      {
        q: 'Is it a template or a component?',
        a: 'A block: one full page you install into your app with the shadcn CLI, with its charts, logs, run sheet and AI SDK recorder as source files in your project. Put it at /agents in your admin and change any line.',
      },
      {
        q: 'Is the agent dashboard free?',
        a: 'It is part of Detent Pro, a one-time purchase with every update after, for unlimited projects including client work. You can try every state of it live on this page before buying.',
      },
    ],
  },
}

export const articleOf = (id: string): BlockArticle | null => BLOCK_ARTICLES[id] ?? null
