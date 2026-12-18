# Run waterfall — Detent

> An agent run told two ways at once: one bar of where the time went, then every step as a plain sentence on its own time track. A step waiting on you lifts out with Approve in it.

Canonical: https://detentui.com/components/trace
Last updated: 2026-12-18

## About

An agent run told two ways at once: one bar of where the time went, then every step as a plain sentence on its own time track. A step waiting on you lifts out with Approve in it.

## When to use

- Use it for: Showing an agent run: where the time went, each step as a sentence, and a step waiting on human approval.
- Don't use it for: Generic logs or request tracing for engineers.

## Placement

A side pane next to the chat or the run’s detail page, 520 to 760 wide. Set `rows` for its height (default 10 steps) or `flush` to fill a pane with no card.

## For agents

Prompt to give a coding agent: "Add Detent's Run waterfall to this project. Fetch https://detentui.com/components/trace.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/trace`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `RunTrace` from `@/components/detent/components/trace/RunTrace` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `title`, `runId`, `spans`, `startedAt`, `status`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- The headline says what the run came to: “9.18 seconds, half of it waiting on you.” One bar splits the time into waiting on a person, the model thinking, tools and retries, printed in grain ink, with the cost and tokens beside the run’s name.
- Story tells each step as a plain sentence for the people the agent works for. Steps shows the step names, tokens and cost for the people who built it. The same rows, the same tracks.
- Every step has a small track on a shared time scale, so the list is also a waterfall; a failed try and its retry share one track, and a wait on a person stays on it as amber hatching.
- It plays live: bars grow, the split fills in and a line marks now on every track. When the run ends, the tracks settle so the run fills them.
- A step waiting on a person lifts out of the list, lit, with Approve and Deny in it.
- With the AI SDK, each tool’s sentence comes from the same lines the chat uses. Rows keep one height and the list scrolls in a fixed frame, so nothing around it moves.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/trace
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/trace/RunTrace`.

## Looks like

![Run waterfall](https://detentui.com/components/trace/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/trace.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { RunTrace } from '@/components/detent/components/trace/RunTrace'
import type { RunStatus, Span } from '@/components/detent/components/trace/RunTrace'

// Times are performance.now() values in ms. say is the plain sentence people read; name is for engineers.
const started = 0
const spans: Span[] = [
  { id: 'plan', name: 'plan', kind: 'model', depth: 0, say: 'Planned the refund', segments: [{ start: 0, end: 900, status: 'ok' }] },
  { id: 'lookup', name: 'lookupOrder', kind: 'tool', depth: 1, say: 'Found order #4821', segments: [{ start: 900, end: 1400, status: 'ok' }] },
  { id: 'refund', name: 'refund', kind: 'tool', depth: 1, say: 'Refund $86.40 to the Visa ending 4021', segments: [{ start: 1400, status: 'waiting' }] },
]

export function AgentRun({ status = 'waiting' }: { status?: RunStatus }) {
  return (
    <RunTrace
      title="Refund order #4821"
      runId="run_8f2a"
      spans={spans}
      startedAt={started}
      status={status}
      onApprove={(id) => console.log('approve', id)}
      onDeny={(id) => console.log('deny', id)}
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `string` |  | What the run is doing, in the header. |
| `runId` (required) | `string` |  | The run's id, shown beside the title. |
| `spans` (required) | `Span[]` |  | Every agent, model and tool call, with when each was busy and how it went. |
| `startedAt` (required) | `number` |  | performance.now() when the run began. |
| `endedAt` | `number` |  | performance.now() when the run finished. Leave it out while it's running. |
| `status` (required) | `RunStatus` |  | How the run stands: running, waiting on a person, done or failed. |
| `rows` | `number` | `10` | How many steps show before the rest scroll. |
| `flush` | `boolean` | `false` | Fill its container as a pane, with no card around it. |
| `nameWidth` | `number` |  | The least width of the step column, in px. |
| `view` | `'story' \| 'steps'` |  | Plain sentences for the people the agent works for, or step names for the people who built it. |
| `defaultView` | `'story' \| 'steps'` | `'story'` |  |
| `onViewChange` | `(v: 'story' \| 'steps') => void` |  |  |
| `currency` | `string` | `'USD'` |  |
| `waitingLabel` | `string` | `'Waiting on you'` | What the time spent on a person is called. |
| `onApprove` | `(id: string) => void` |  | Called with a span's id when a person approves the step it's waiting on. |
| `onDeny` | `(id: string) => void` |  | Called with a span's id when a person denies it. |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [LLM Observability UI Components for React](https://detentui.com/llm-observability-ui)
- [AI Coding Agent UI Components for React](https://detentui.com/ai-coding-agent-ui)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
