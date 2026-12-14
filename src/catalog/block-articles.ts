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
}

export const articleOf = (id: string): BlockArticle | null => BLOCK_ARTICLES[id] ?? null
