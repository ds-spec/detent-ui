# AI agent chat UI for React (Agent chat) — Detent

> A real AI SDK conversation: the answer thinks, reads and streams, the run draws itself beside it, and anything that needs a person waits for a yes where you were typing.

Canonical: https://detentui.com/blocks/agent-chat
Last updated: 2026-12-18

## About

A chat interface for AI agents, built on the AI SDK’s useChat. The answer streams with its reasoning and sources, every tool call draws as a step in a live run beside the thread, and tools that move money or message a customer stop and wait for a yes. It installs with the shadcn CLI as source you own.

## What it draws from your stream

Point `api` at any route that returns `toUIMessageStreamResponse()` and each part of the AI SDK message lands where a person expects it. Nothing is re-wrapped: the block reads the same parts your own UI would.

- **Reasoning**: becomes the live thought above the answer, so a person sees what it is weighing while it works.
- **Tool calls**: become steps under the thought, each saying what it is doing in words, then what it found.
- **Sources**: become numbered citations in the reply, so a claim links to where it came from.
- **The run**: is a live waterfall beside the thread: every model call and tool, with real durations measured as the parts arrive.
- **Tools**: are listed under the run with what each one is doing right now and how long its last call took.

## Every state, designed

A chat that only looks right while idle breaks the first time a tool is slow. Each state below is drawn, and you can pin any of them under the demo to look at it still.

- **Empty**: a new chat with the tools it can use and a few starters, so the first message is one press away.
- **Running**: the agent is mid-step; the step says what it is looking up, and the run beside it grows as it goes.
- **Needs approval**: the run stops on a dashed line, and the prompt box steps aside for a card that says what will happen, with the amount, the account and the reasons.
- **Done**: the answer is in with its citations, the run shows where the time went, and follow-ups are offered under it.
- **Error**: the chat route couldn’t be reached; the thread says so plainly where the answer would be, with a retry beside it.

## Wire it to your AI SDK route

The route is ordinary AI SDK code. Mark any tool that should ask first with `needsApproval: true`; the model calls it as usual, and the stream stops at that call until the person answers.

On the page, `tools` describes how each tool reads: what it says while it runs, what it says when it is done, and for risky ones, what the approval card shows.

```tsx
// app/api/chat/route.ts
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
}
```

```tsx
// app/support/page.tsx
'use client'
import { AgentChat } from '@/components/detent/blocks/chat/AgentChat'
import type { AgentTool } from '@/components/detent/blocks/chat/content'

const tools: Record<string, AgentTool> = {
  lookupOrder: {
    label: 'Look up orders',
    kind: 'search',
    running: (i: { orderId: string }) => `Looking up order #${i.orderId}`,
    done: 'Found the order',
  },
  refund: {
    label: 'Refund orders',
    risk: 'high',
    reason: 'Moves money',
    confirm: (i: { amount: number }) => `Refund $${i.amount.toFixed(2)}`,
    running: 'Refunding',
    done: 'Refunded',
  },
}

export default function Support() {
  return <AgentChat api="/api/chat" assistant="Support" tools={tools} starters={['Where is order #4471?']} />
}
```

## Approvals people can trust

An approval belongs where the person is already looking. The card takes the prompt box’s place, so it can’t be missed and can’t be scrolled past. Enter approves and Esc denies. Anything that moves money takes a second press that names the amount, so a yes is never an accident.

A no is an answer too. The denial goes back to the model as the tool’s result, and it says what it did instead, rather than stopping in silence. For the full pattern, see [Agents that ask first](https://detentui.com/guides/human-in-the-loop-approvals).

## On phones, and in your theme

Below 1024px the run folds into a sheet behind one button, and on a phone the thread, the composer and the approval card all fit the width.

It takes your shadcn theme tokens, and `accent` sets the one colour everything else derives from. The source lands in your project, so every line is yours to change.

## Free pieces and Pro

Agent chat is part of Detent Pro, a one-time purchase, and you can try it live here first. If you are building your own chat, these free pieces (MIT) cover parts of it: the [Prompt box](https://detentui.com/components/prompt), the [Tool call](https://detentui.com/components/tool-call) line, [Agent status](https://detentui.com/components/agent-status) and the [Model picker](https://detentui.com/components/models). For every AI agent piece in one place, see [AI agent UI components](https://detentui.com/ai-agent-ui).

## Questions

**Does this agent chat work with the Vercel AI SDK?** Yes. It runs on the AI SDK’s own useChat and reads the UI message stream, so any route that returns toUIMessageStreamResponse() works, with reasoning, tool calls and sources each drawn by the part built for them.

**Which models can it use?** Any model the AI SDK can stream from, such as OpenAI, Anthropic or Google models. The block reads the message stream, not a provider, so changing models is a change to your route only.

**How do tool approvals work?** Mark a tool with needsApproval: true in your route. When the model calls it, the run stops and the prompt box becomes an approval card. Enter approves and Esc denies; a denial goes back to the model so it can say what it did instead.

**Can I use it with LangGraph or my own backend?** It expects the AI SDK UI message stream, so a backend in another stack can feed it by returning that format from the api route. If you would rather pass data as props, the free Tool call, Agent status and Prompt box components take plain props.

**Is the agent chat free?** Agent chat is part of Detent Pro, a one-time purchase with every update after. You can try every state of it live on this page before buying. The Prompt box, Tool call, Agent status and Model picker are free under MIT.

## Details

- It runs on the AI SDK’s own useChat. Point it at any route that returns toUIMessageStreamResponse() and every part lands where it belongs.
- Reasoning becomes the live thought, tool calls become the steps under it, sources become the citations, and the reply streams without re-wrapping.
- The run beside the thread is a live waterfall of every model call and tool, with real durations the hook measures as parts arrive.
- Tools that need approval stop the run on a dashed line. The prompt box steps aside for the approval card, and money takes a second press that names the amount.
- A no is an answer too: the denial goes back to the model, and it says what it did instead.
- The tools list shows what each one is doing right now, and how long its last call took.
- Below 1024px the run folds into a sheet; on a phone the thread, the composer and the card all fit the width.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Tab | Take the suggestion |
| Enter | Send, or approve |
| Esc | Deny |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/agent-chat
```

## For agents

Prompt to give a coding agent: "Add Detent's Agent chat to this project. Fetch https://detentui.com/blocks/agent-chat.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/agent-chat`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `AgentChat` from `@/components/detent/blocks/chat/AgentChat` and render it where the user asked, sized and placed as the Placement section says. Use the props table on this page and pass the project's real data, not the demo values.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `api` | `string` | `'/api/chat'` | Your AI SDK route: anything that returns toUIMessageStreamResponse(). |
| `assistant` | `string` | `'Detent'` | Who’s working, on the approval card and at the top of the run. |
| `tools` | `Record<string, AgentTool>` |  | The tools on your route, by name: what each says while it runs and when it’s done, and for tools that ask first, their card. |
| `starters` | `string[]` |  | Offered while the thread is empty. |
| `followUps` | `string[]` |  | Offered under a finished answer. Ones already asked drop out. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Chat UI Components for React](https://detentui.com/ai-chat-ui-components)
- [AI Customer Support UI Components for React](https://detentui.com/ai-customer-support-ui)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
