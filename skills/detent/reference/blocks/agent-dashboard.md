# AI agent dashboard for React (Agent dashboard) — Detent

> One page for the agents you run in production. A sentence says what happened today, the charts show where, and any failed run opens step by step with a retry you approve.

Canonical: https://detentui.com/blocks/agent-dashboard
Last updated: 2026-12-18

## About

A dashboard for the AI agents you run in production: what happened today in one sentence, runs and failures by hour, run time, cost by model, live logs and spend against your cap. A failed run opens step by step, with a retry you approve. It records straight from the AI SDK and installs with the shadcn CLI as source you own.

## What it shows

One page answers the questions a founder asks about their agents each morning: did they work, what broke, and what did it cost.

- **Today**: a sentence written from your data: how many runs, how many failed, and on which tool after which deploy.
- **Runs by hour**: failures stacked in red over the hours still to come, with each deploy pinned on the line.
- **Run time**: p95 and p50 against yesterday, with your limit across it. Hover any hour for the numbers.
- **Models and tools**: tokens or cost split by model, and calls and failures by tool, so a bad model or a flaky tool shows itself.
- **Agents**: each one with what it may do on its own, and what it has to ask you first.
- **Logs**: stream in live with search and level filters. New lines wait behind a pill instead of pushing you away.
- **Spend**: the day so far, the pace to midnight against your cap, and where the money went by agent and by model.

## A failed run, step by step

Any run opens in a sheet. Scrub through it in time with the arrow keys and see each step’s tokens and seconds, so the step that failed is plain. A retry says what will change before it runs, and runs only when you approve it.

## Wire it to the AI SDK

Register the recorder once and every `generateText` and `streamText` call lands on the dashboard with its model calls, tokens, cost, tool calls and errors. Name each agent with `functionId` where you call the model. One route serves the dashboard’s data and one streams its logs; the full code is in the recipe on this page.

The recorder keeps recent runs in memory, which is enough to try it. For production, save each finished run in `onRecord`, then build the same page from your own records with `toDashboard`.

## Every state, designed

Loading, empty and error keep the exact layout of the live page, so nothing jumps when data lands, and an error offers Try again in place. Runs and logs are virtualized, so ten thousand rows scroll like ten. Below 900px the side column stacks under the charts, and on a phone the run sheet fills the width.

## Free pieces and Pro

Agent dashboard is part of Detent Pro, a one-time purchase, and you can try it live here first. For the app your users talk to the agent in, see the [Detent template](https://detentui.com/templates/detent) and [Agent chat](https://detentui.com/blocks/agent-chat). For every AI agent piece in one place, see [AI agent UI components](https://detentui.com/ai-agent-ui), and for the patterns behind them, [AI agent UI patterns](https://detentui.com/guides/ai-agent-ui).

## Questions

**Does the agent dashboard work with the Vercel AI SDK?** Yes. Register its recorder with the AI SDK’s telemetry and every generateText and streamText call is recorded with its model calls, tokens, cost, tool calls and errors. Name each agent with functionId where you call the model.

**Do I need a database?** Not to try it: the recorder keeps recent runs in memory. For production, save each finished run in onRecord to the database you already use, and build the dashboard from those records with toDashboard.

**Can I use it without the AI SDK?** Yes. The dashboard takes one data prop, so runs from LangGraph, your own agent loop or any tracing tool can fill it once they are shaped as its typed data.

**Is it a template or a component?** A block: one full page you install into your app with the shadcn CLI, with its charts, logs, run sheet and AI SDK recorder as source files in your project. Put it at /agents in your admin and change any line.

**Is the agent dashboard free?** It is part of Detent Pro, a one-time purchase with every update after, for unlimited projects including client work. You can try every state of it live on this page before buying.

## Details

- The top line is written from your data: how many runs, how many failed, and which tool they failed on after which deploy.
- Runs by hour stack failures in red over hatched tracks for the hours still to come, with the deploy pinned on the line.
- Run time draws p95 and p50 against yesterday, with your limit across it. Hover any hour for the numbers.
- Models split tokens or cost by model, tools show calls and failures by hour, and each agent carries what it may do: reads, opens the form, or asks you.
- A run opens in a sheet: scrub through it in time, see each step’s tokens and seconds, and approve a retry with the change spelled out before it runs.
- Logs stream in live with search and level filters. Scroll down and new lines wait behind a pill instead of pushing you away. Any line opens its fields and its run.
- Spend shows the day so far, the pace to midnight against your cap, and where the money went by agent and by model.
- Loading, empty and error keep the exact same layout, so nothing jumps when data lands. Runs and logs are virtualized, so 10,000 rows scroll like 10.
- Built for the AI SDK: register the recorder once and every generateText and streamText call lands here with its model calls, tokens, cost, tool calls and errors. Logs stream over one route.
- Below 900px the side column stacks under the charts; below 640px the stats go two across and the run sheet fills the width.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ←  → | Scrub a run |
| Esc | Close a run |

## Placement

Its own route, filling the area below the app header (full width, at least the viewport height). Not inside a card or beside other content.

## Install (Pro required)

```bash
npx shadcn add @detent-pro/agent-dashboard
```

## For agents

Prompt to give a coding agent: "Add Detent's Agent dashboard to this project. Fetch https://detentui.com/blocks/agent-dashboard.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/agent-dashboard`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `AgentDashboard` from `@/components/detent/blocks/agent-dashboard/AgentDashboard` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below, keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Example

```tsx
// lib/agents.ts: record every generateText and streamText call
import { registerTelemetry } from "ai"
import { createAgentRecorder } from "@/components/detent/blocks/agent-dashboard/ai-sdk"

export const agents = createAgentRecorder({
  pricing: { "claude-sonnet-5.5": { input: 3, output: 15 } }, // $ per 1M tokens; AI Gateway cost is read on its own
  onRecord: (run) => {}, // save finished runs to your database here
})
registerTelemetry(agents.telemetry)

// Name each agent where you call the model
await generateText({ model, tools, prompt, telemetry: { functionId: "Support" } })

// app/api/agents/route.ts
import { agents } from "@/lib/agents"
export const GET = (req: Request) => {
  const timeZone = new URL(req.url).searchParams.get("tz") ?? undefined // the viewer's day and hours, not the server's
  return Response.json(agents.snapshot({ timeZone, cap: 40, deploys: [{ at: "2026-11-17T14:14:00Z", label: "v41" }] }))
}

// app/api/agents/logs/route.ts
import { logStream } from "@/components/detent/blocks/agent-dashboard/ai-sdk"
export const GET = (req: Request) => logStream(agents, req.signal, new URL(req.url).searchParams.get("tz") ?? undefined)

// app/agents/page.tsx
"use client"
import { useEffect, useState } from "react"
import { AgentDashboard } from "@/components/detent/blocks/agent-dashboard/AgentDashboard"
import { subscribeToLogs } from "@/components/detent/blocks/agent-dashboard/ai-sdk"
import type { AgentDashboardData } from "@/components/detent/blocks/agent-dashboard/types"

const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
const logs = subscribeToLogs(`/api/agents/logs?tz=${tz}`)

export default function Page() {
  const [data, setData] = useState<AgentDashboardData>()
  const [failed, setFailed] = useState(false)
  const load = () => fetch(`/api/agents?tz=${tz}`).then((r) => r.json()).then(setData, () => setFailed(true))
  useEffect(() => void load(), [])
  return <AgentDashboard data={data} autoplay={false} state={failed ? "error" : data ? "live" : "loading"} subscribeLogs={logs} onReload={() => (setFailed(false), load())} />
}

// Runs saved elsewhere? Build the same page from them:
// toDashboard(records, { cap: 40, yesterday })
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `AgentDashboardData` |  | Everything it draws: runs by hour, recent runs with their steps, agents, models, tools, latency, spend, issues, deploys and logs. |
| `state` | `'live' \| 'loading' \| 'empty' \| 'error'` | `'live'` | What to show while data is on its way, when there is none yet, or when it failed to load. |
| `title` | `string` | `'Agents'` | The name in the header. |
| `initialTab` | `'Overview' \| 'Logs' \| 'Spend'` | `'Overview'` | The view it opens on. |
| `framed` | `boolean` | `true` | Draw its own rounded card. Turn off when it fills a page. |
| `onRetryRun` | `(run: Run) => Promise<void> \| void` |  | Called when a person approves a retry. Reject the promise and the sheet says the retry failed. |
| `onReload` | `() => void` |  | Called from Try again in the error state. |
| `subscribeLogs` | `(push: PushLog) => () => void` |  | Stream new log lines in: call push with each line, and return a function that stops the stream. |
| `accent` | `string` | `'#3a5bf6'` | The one accent colour. Selection, focus, links and the AI’s glow all derive from it. |
| `autoplay` | `boolean` | `false` | Plays the scripted demo the site shows: it types, clicks and, in a chat, sends and approves. Leave it off in a real app. It hands over for good the moment someone touches the block. |
| `className` | `string` |  | Added to the root. The block fills its container and lays itself out by its width. |

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [LLM Observability UI Components for React](https://detentui.com/llm-observability-ui)
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All blocks](https://detentui.com/blocks)
- [Pro](https://detentui.com/pro)
