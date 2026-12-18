# Goal numerals — Detent

> Each goal as a soft bar with its percentage set large on top. Flick through the month and every bar and number moves as one. At 100% a bar holds under your hand, then breaks through amber.

Canonical: https://detentui.com/components/rings
Last updated: 2026-12-18

## About

Each goal as a soft bar with its percentage set large on top. Flick through the month and every bar and number moves as one. At 100% a bar holds under your hand, then breaks through amber.

## When to use

- Use it for: Progress toward several goals in a period, flicked month by month.
- Don't use it for: A single progress bar or a loading indicator.

## Placement

A card up to about 420 wide, in a dashboard sidebar or a goals section.

## For agents

Prompt to give a coding agent: "Add Detent's Goal numerals to this project. Fetch https://detentui.com/components/rings.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/rings`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `GoalNumerals` from `@/components/detent/components/charts/GoalNumerals` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `goals`, `days`, `today`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- One large, plain percentage per goal on a soft bar. The digits turn on real wheels, driven by the same value as the bar, so the two can’t drift apart.
- A goal is a wall. Push a bar into 100% and the number stops while the end of the bar gives under your hand. Keep going and it breaks: the number runs up to where it really is and amber floods back from the far end. Pull back and it closes.
- Beneath the goals, the period. Hover or drag along it to read a day, or flick it and the card coasts with momentum and comes to rest on a day. The days to come are out of reach, so the end stretches.
- The line under the name says whether a goal is ahead of the period’s pace, on it, or by how much it’s over, and an amber dot marks the day each goal went over.
- Let go and it comes back to today. Arrow keys step a day at a time; End or Escape come back.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/rings
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/charts/GoalNumerals`.

## Looks like

![Goal numerals](https://detentui.com/components/rings/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/rings.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
"use client"

import { ChartCard, GoalNumerals, compact } from "@/components/detent/components/charts/GoalNumerals"
import type { Goal } from "@/components/detent/components/charts/GoalNumerals"
import { useState } from "react"

const goals: Goal[] = [
  { id: "signups", label: "Signups", goal: 1000, series: [120, 260, 410, 530, 680] },
  { id: "trials", label: "Trials", goal: 300, series: [40, 95, 150, 210, 335] },
]

export default function Page() {
  const [day, setDay] = useState<number | null>(null)
  const at = (g: Goal) => g.series[Math.min(day ?? 4, g.series.length - 1)]

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[420px]">
        <ChartCard
          title="Goals this week"
          table={{
            head: ["Goal", "Now", "Target"],
            rows: goals.map((g) => [g.label, compact(at(g)), compact(g.goal)]),
          }}
        >
          <GoalNumerals
            goals={goals}
            days={7}
            today={4}
            dayLabel={(d) => `Oct ${d + 1}`}
            onDayChange={setDay}
          />
        </ChartCard>
      </div>
    </main>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `goals` (required) | `Goal[]` |  |  |
| `days` (required) | `number` |  | How many days the period has. |
| `today` (required) | `number` |  | Which day is today, counting from 0. The scrubber stops here. |
| `dayLabel` | `(day: number) => string` | `(d) => `Day ${d + 1}`` | How to name a day on the scrubber, e.g. (d) => `Oct ${d + 1}`. |
| `onDayChange` | `(day: number \| null) => void` |  | Called with the day being read, or null when it's back on today. |
| `onOver` | `(ids: string[]) => void` |  | Called with the goals past their wall, the moment one breaks through or falls back. |
| `muted` | `boolean` |  | Silence the soft click as a bar breaks through. |
| `ref` | `Ref<GoalsHandle>` |  |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ← → | Step a day |
| Home | The first day |
| End | Back to today |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
