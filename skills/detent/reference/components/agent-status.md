# Agent status — Detent

> A nine-cell mark that says what an agent is doing at any size. Working chases around the edge, needs you breathes in the middle, blocked is a red bar and done fills in, so it still reads at 10px on an avatar.

Canonical: https://detentui.com/components/agent-status
Last updated: 2026-12-18

## About

A nine-cell mark that says what an agent is doing at any size. Working chases around the edge, needs you breathes in the middle, blocked is a red bar and done fills in, so it still reads at 10px on an avatar.

## When to use

- Use it for: Showing whether an AI agent is idle, working, needs a person, is blocked or done, from 10px on an avatar to a labelled status.
- Don't use it for: Generic online/offline presence for people.

## Placement

Beside an agent’s name in rows, headers and lists, or at 10px on the corner of its avatar with `showLabel={false}`.

## For agents

Prompt to give a coding agent: "Add Detent's Agent status to this project. Fetch https://detentui.com/components/agent-status.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/agent-status`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `AgentStatus` from `@/components/detent/components/agent-status/AgentStatus` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `status`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Five states: `idle`, `working`, `waiting`, `blocked` and `done`, each in its status colour.
- Changing state ripples out from the centre; the label beside it rolls to the new word.
- Pass `label` for your own words, like "Refunded" or "No Stripe access", while the mark keeps the state.
- `showLabel={false}` gives the mark alone, labelled for screen readers. `StatusMark` is exported for avatars. Reduced motion stops the chase and breathe.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/agent-status
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/agent-status/AgentStatus`.

## Looks like

![Agent status](https://detentui.com/components/agent-status/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/agent-status.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
'use client'

import { useEffect, useState } from 'react'
import { AgentStatus, STATUS_LABEL, StatusMark } from '@/components/detent/components/agent-status/AgentStatus'
import type { AgentState } from '@/components/detent/components/agent-status/AgentStatus'

const ORDER: AgentState[] = ['idle', 'working', 'waiting', 'blocked', 'done']
const CREW: { name: string; task: string; seq: [AgentState, string][] }[] = [
  { name: 'Refunds', task: 'Order #4821, Maya Chen', seq: [['working', 'Working'], ['waiting', 'Needs you'], ['done', 'Refunded']] },
  { name: 'Triage', task: '14 new tickets', seq: [['working', 'Sorting'], ['done', 'Sorted 14'], ['idle', 'Idle']] },
  { name: 'Billing', task: 'Invoice INV-2207', seq: [['blocked', 'No Stripe access'], ['working', 'Retrying'], ['done', 'Sent']] },
]
function Mark({ size = 20 }: { size?: number }) {
  return (
    <span aria-hidden className="grid shrink-0 place-items-center rounded-[6px] bg-[light-dark(#fff,#232327)] text-ink shadow-[0_0_0_0.5px_var(--line),0_1px_1.5px_rgb(0_0_0/0.06)]" style={{ width: size, height: size }}>
      <svg width={11} height={11} viewBox="0 0 16 16" fill="currentColor">
        <rect x="1.5" y="1.5" width="5.6" height="5.6" rx="1.6" />
        <rect x="8.9" y="1.5" width="5.6" height="5.6" rx="2.8" fillOpacity="0.22" />
        <rect x="1.5" y="8.9" width="5.6" height="5.6" rx="2.8" fillOpacity="0.22" />
        <rect x="8.9" y="8.9" width="5.6" height="5.6" rx="1.6" fillOpacity="0.5" />
      </svg>
    </span>
  )
}
export function AgentStatusExample() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 700)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 p-4">
      <div className="grid w-[300px] max-w-full grid-cols-5 gap-2">
        {ORDER.map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <StatusMark status={s} size={20} />
            <span className="text-[11px] whitespace-nowrap text-ink-3">{STATUS_LABEL[s]}</span>
          </div>
        ))}
      </div>
      <div className="w-[420px] max-w-full overflow-hidden rounded-[12px] bg-surface shadow-[0_0_0_0.5px_light-dark(rgb(0_0_0/0.07),rgb(255_255_255/0.09)),0_1px_2px_light-dark(rgb(0_0_0/0.05),transparent)]">
        {CREW.map((c, i) => {
          const [status, label] = c.seq[Math.floor((tick + i) / 3) % c.seq.length]
          return (
            <div key={c.name} className="flex h-10 items-center gap-2.5 border-b border-line px-3 last:border-b-0">
              <span className="relative shrink-0">
                <Mark />
                <span className="absolute -right-1 -bottom-1 grid place-items-center rounded-full bg-surface p-px">
                  <StatusMark status={status} size={10} label="" />
                </span>
              </span>
              <span className="shrink-0 text-[13px] font-medium tracking-[-0.006em] text-ink">{c.name}</span>
              <span className="min-w-0 truncate text-[12px] text-ink-3">{c.task}</span>
              <span className="ml-auto shrink-0">
                <AgentStatus status={status} label={label} />
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` (required) | `AgentState` |  | `idle`, `working`, `waiting` (needs you), `blocked` or `done`. |
| `label` | `string` |  | Your own words for the state, like "Refunded". |
| `size` | `number` | `14` | The mark’s size in px. Default 14. |
| `showLabel` | `boolean` | `true` | Set false for the mark alone. |
| `className` | `string` | `''` |  |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [AI Agent UI Components for React](https://detentui.com/ai-agent-ui)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
