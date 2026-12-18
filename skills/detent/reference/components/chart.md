# Baseline chart — Detent

> A metric against any day you choose. Click the line and that day becomes the level: above it prints blue, below it red, and the sentence reads again from there.

Canonical: https://detentui.com/components/chart
Last updated: 2026-12-18

## About

A metric against any day you choose. Click the line and that day becomes the level: above it prints blue, below it red, and the sentence reads again from there.

## When to use

- Use it for: One metric over time where the reader picks the day everything else is compared against.
- Don't use it for: Comparing many series, or a dashboard of small sparklines. Use [Outlook chart](https://detentui.com/components/trend.md) instead.

## Placement

A dashboard card, 480 to 720 wide. It draws no card of its own, so wrap it in one (bg-surface, the card edge, 16 to 20px padding) and put the metric it explains in that card’s header. It is about 450 tall with its sentence.

## For agents

Prompt to give a coding agent: "Add Detent's Baseline chart to this project. Fetch https://detentui.com/components/chart.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/chart`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `BaselineChart` from `@/components/detent/components/baseline/BaselineChart` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `data`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- The headline is a sentence, “Since Sep 6, up $18,000 by Oct 8, or 42.7%”, so the answer comes before the chart.
- Click any day and the level glides there. Gain prints in blue grain and loss in red, against the day you chose.
- Point along the line and the sentence reads to that day instead of the latest.
- Set `look="plain"` for flat fills where the grain is too much.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/chart
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/baseline/BaselineChart`.

## Looks like

![Baseline chart](https://detentui.com/components/chart/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/chart.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
"use client"

import { BaselineChart } from "@/components/detent/components/baseline/BaselineChart"
import type { Reading } from "@/components/detent/components/baseline/BaselineChart"

const data: Reading[] = [
  { label: "May", value: 12_400 },
  { label: "Jun", value: 13_900 },
  { label: "Jul", value: 13_200 },
  { label: "Aug", value: 15_800 },
  { label: "Sep", value: 17_100 },
  { label: "Oct", value: 19_600 },
]

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[640px]">
        <BaselineChart
          data={data}
          label="Monthly revenue"
          format={(n) => `$${n.toLocaleString("en-US")}`}
          onStart={(i) => console.log(i)}
        />
      </div>
    </main>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `Reading[]` |  | The readings, oldest first. |
| `start` | `number` | `0` | Which reading it starts from. |
| `format` | `(n: number) => string` | `(n) => n.toLocaleString('en-US')` | Formats an amount for the sentence. |
| `label` | `string` | `'Metric'` | Names the chart for screen readers. |
| `look` | `'ink' \| 'plain'` | `'ink'` | Grain ink, or flat fills. |
| `onStart` | `(i: number) => void` |  | Called with the reading a person chose to start from. |
| `ref` | `Ref<BaselineHandle>` |  |  |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ← / → | Read the day before or after |
| Home / End | First or latest day |
| ↵ | Start from this day |
| Esc | Let go |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
