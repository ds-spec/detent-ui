# Tool call — Detent

> Every tool call your agent makes, as one quiet line: "Refunding" shimmers while it runs, turns into "Refunded $38.00 to Maya Chen" when it lands, and opens to show what was sent and what came back.

Canonical: https://detentui.com/components/tool-call
Last updated: 2026-12-18

## About

Every tool call your agent makes, as one quiet line: "Refunding" shimmers while it runs, turns into "Refunded $38.00 to Maya Chen" when it lands, and opens to show what was sent and what came back.

## When to use

- Use it for: One line per tool an AI agent calls inside a chat or run, live while it runs, opening to show what was sent and what came back.
- Don't use it for: A whole run with timing across many tools. Use [Agent circuit](https://detentui.com/components/agent-circuit.md) instead.

## Placement

Inline in a chat or run transcript, under the agent message that made the call. It keeps one width across running, done and failed (at least `minWidth`, default 300) and only grows downward when opened.

## For agents

Prompt to give a coding agent: "Add Detent's Tool call to this project. Fetch https://detentui.com/components/tool-call.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/tool-call`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `ToolCall` from `@/components/detent/components/tool-call/ToolCall` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `tool`, `state`, `running`, `done`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Running shows a live timer that turns amber once it passes the `typical` time; done shows how long it took.
- Open a done call to see a small bar against the usual time, then `input` and `output` as rows, each copyable as JSON.
- A failed call gets a red dot, says why in `error`, and shows Retry when you pass `onRetry`.
- It measures every state up front and keeps that width, so going from running to done or failed never moves the page.
- Pass any `icon`; `AppMark` draws a brand mark from a Simple Icons path. Follows light and dark and reduced motion.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/tool-call
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/tool-call/ToolCall`.

## Looks like

![Tool call](https://detentui.com/components/tool-call/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/tool-call.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { useEffect, useState } from 'react'
import { siIntercom, siShopify, siStripe } from 'simple-icons'
import { AppMark } from '@/components/detent/components/tool-call/AppMark'
import { ToolCall } from '@/components/detent/components/tool-call/ToolCall'
import type { ToolCallState } from '@/components/detent/components/tool-call/ToolCall'

export function ToolCallExample() {
  const [touched, setTouched] = useState(false)
  const [lookup, setLookup] = useState<ToolCallState>('running')
  const [reply, setReply] = useState<ToolCallState>('error')

  useEffect(() => {
    if (touched && lookup === 'done') return
    const id = setTimeout(() => setLookup((s) => (s === 'running' ? 'done' : 'running')), lookup === 'running' ? 1500 : 2600)
    return () => clearTimeout(id)
  }, [lookup, touched])

  useEffect(() => {
    if (reply !== 'running') return
    const id = setTimeout(() => setReply('done'), 1200)
    return () => clearTimeout(id)
  }, [reply])

  return (
    <div className="flex h-[400px] w-[420px] max-w-full items-start justify-center p-4 pt-10" onPointerDown={() => setTouched(true)} onKeyDown={() => setTouched(true)}>
      <div className="flex w-[380px] max-w-full flex-col items-start gap-2">
        <ToolCall
          tool="Stripe"
          icon={<AppMark path={siStripe.path} bg="#635bff" color="#fff" size={18} />}
          running="Refunding"
          done="Refunded"
          target="$38.00 to Maya Chen"
          state="done"
          ms={428}
          typical={520}
          input={[['charge', 'ch_3QhT2c…8f2'], ['amount', '$38.00'], ['reason', 'late delivery']]}
          output={[['refund', 're_3QhT9x…a71'], ['status', 'succeeded'], ['lands in', '5–10 business days']]}
        />
        <ToolCall
          tool="Shopify"
          icon={<AppMark path={siShopify.path} bg="#5e8e3e" color="#fff" size={18} />}
          running="Looking up order"
          done="Looked up order"
          target="#4821"
          state={lookup}
          ms={312}
          typical={1100}
          input={[['order', '4821']]}
          output={[['status', 'Fulfilled'], ['carrier', 'DHL Express'], ['tracking', 'JD0142 8831 GB']]}
        />
        <ToolCall
          tool="Intercom"
          icon={<AppMark path={siIntercom.path} bg="#1f6bff" color="#fff" size={18} />}
          running="Sending reply"
          done="Sent reply"
          failed="Couldn’t send reply"
          target="to Maya Chen"
          state={reply}
          ms={236}
          typical={900}
          error="The conversation is closed. Reopen it, then retry."
          onRetry={() => setReply('running')}
          input={[['conversation', 'conv_8812'], ['as', 'Lumen']]}
          output={[['message', 'msg_55120'], ['delivered', 'yes']]}
        />
      </div>
    </div>
  )
}
```

The example also uses `simple-icons`, which the install doesn't bring: `npm i simple-icons`, or swap in what the project already uses (for icons, its own icon set).

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tool` (required) | `string` |  | The service the call went to, as in "Sent to Stripe" and "Waiting for Stripe". |
| `state` (required) | `ToolCallState` |  | `running`, `done` or `error`. |
| `running` (required) | `string` |  | The verb while it runs, like "Refunding". |
| `done` (required) | `string` |  | The verb once it lands, like "Refunded". |
| `failed` | `string` |  | The verb when it fails, like "Couldn’t refund". Defaults to the running verb. |
| `target` | `string` |  | What the call acted on, shown after the verb in full ink. |
| `icon` | `ReactNode` |  | The tool’s mark, drawn at 18–20px. `AppMark` makes one from a Simple Icons path. |
| `ms` | `number` |  | How long the call took, in milliseconds. |
| `typical` | `number` |  | How long it usually takes. The live timer turns amber past it, and a done call compares against it. |
| `input` | `ToolCallField[]` | `[]` | What was sent, as `[label, value]` rows. |
| `output` | `ToolCallField[]` | `[]` | What came back, as `[label, value]` rows. |
| `error` | `string` |  | Why it failed, in one sentence. |
| `retryLabel` | `string` | `'Retry'` | The Retry button’s label. |
| `onRetry` | `() => void` |  | Called when Retry is pressed. Without it, no button. |
| `open` | `boolean` |  | Opens or closes it from outside. |
| `defaultOpen` | `boolean` | `false` | Starts open. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when someone opens or closes it. |
| `minWidth` | `number` | `300` | The narrowest it gets, so a list of calls lines up. Default 300. |
| `className` | `string` | `''` |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Enter / Space | Open or close |
| Tab | Copy buttons and Retry |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [AI Chat UI Components for React](https://detentui.com/ai-chat-ui-components)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
