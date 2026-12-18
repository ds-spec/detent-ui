# Metric explainer — Detent

> A metric that explains itself: the number, the change in words, the AI’s reading of why it moved, and the drivers behind it ranked by how much each one counted.

Canonical: https://detentui.com/components/metric
Last updated: 2026-12-18

## About

A metric that explains itself: the number, the change in words, the AI’s reading of why it moved, and the drivers behind it ranked by how much each one counted.

## When to use

- Use it for: One KPI that explains itself: value, change in words, the reason it moved and its ranked drivers.
- Don't use it for: A grid of many small stat tiles.

## Placement

The lead card of a dashboard, about 640 wide (its `width` default) and about 550 tall with its drivers. Give it the full row, or pair it with a column of smaller cards that adds up to its height, so no empty space sits beside it. In a grid column, pass `width="100%"` so it fills the column.

## For agents

Prompt to give a coding agent: "Add Detent's Metric explainer to this project. Fetch https://detentui.com/components/metric.md and follow its "For agents" steps."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. Install it from the project root: `npx shadcn@latest add https://detentui.com/r/metric`
4. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
5. Import `MetricExplainer` from `@/components/detent/components/metric/MetricExplainer` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `metrics`), keep its layout, and swap in the project's real data.
6. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
7. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
8. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
9. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
10. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
11. Tell the user what you added, where, and anything they still need to fill in.

## Details

- The change is said in words, “up $12,410 on September”, not as a green or red pill: which way is good depends on the number.
- The reading arrives word by word when you switch metrics, in a space held for three lines, so nothing below it moves.
- Drivers carry what happened, not just a name, and what pulled against the change sits quietly in grey.

## Install

Free, MIT licensed.

```bash
npx shadcn add https://detentui.com/r/metric
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/metric/MetricExplainer`.

## Looks like

![Metric explainer](https://detentui.com/components/metric/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/metric.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
"use client"

import { MetricExplainer } from "@/components/detent/components/metric/MetricExplainer"
import type { Metric } from "@/components/detent/components/metric/MetricExplainer"

const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`

const metrics: Metric[] = [
  {
    id: "burn",
    name: "Burn",
    value: 84_200,
    previous: 71_790,
    format: dollars,
    vs: "September",
    reason: "Burn rose mostly because of the new AWS region, with contractor spend close behind.",
    basis: "From 1,284 transactions in the ledger",
    drivers: [
      { name: "AWS", note: "the new eu-west region, live since Oct 9", amount: 8_920, phrase: "the new AWS region" },
      { name: "Contractors", note: "two designers for the launch", amount: 5_400, phrase: "contractor spend" },
      { name: "Software", note: "annual renewals moved to monthly", amount: -1_910 },
    ],
  },
  {
    id: "revenue",
    name: "Revenue",
    value: 212_500,
    previous: 196_300,
    format: dollars,
    vs: "September",
    reason: "Revenue grew on enterprise upgrades, slightly offset by churn in the starter plan.",
    drivers: [
      { name: "Enterprise", note: "three accounts moved up a plan", amount: 19_400, phrase: "enterprise upgrades" },
      { name: "Starter churn", note: "41 accounts left", amount: -3_200, phrase: "churn" },
    ],
  },
]

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <MetricExplainer
        metrics={metrics}
        defaultMetric="burn"
        period="October · as of Oct 28"
        onMetricChange={(id) => console.log(id)}
      />
    </main>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `metrics` (required) | `Metric[]` |  |  |
| `metric` | `string` |  | The metric shown, if you control it. |
| `defaultMetric` | `string` |  | The metric shown first, if you don't. |
| `onMetricChange` | `(id: string) => void` |  |  |
| `period` | `string` |  | What the numbers cover, at the top right, e.g. "October · as of Oct 28". |
| `width` | `number \| string` | `640` | Its width. The height never changes as metrics switch. |
| `footer` | `ReactNode` |  | Quiet actions under the basis line, e.g. "Show the AWS lines". |
| `highlight` | `string \| null` | `null` | A driver to point at from outside, by name, as a person pointing would. A scripted demo uses it. |
| `tabs` | `boolean` | `true` |  |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [LLM Observability UI Components for React](https://detentui.com/llm-observability-ui)
- [shadcn Dashboard Blocks and Components for React](https://detentui.com/shadcn-dashboard-blocks)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
