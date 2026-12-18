# Lasso scatter — Detent

> Every request a dot. Draw a lasso round any cluster and the headline says what it is: how many, their averages, and the group most belong to.

Canonical: https://detentui.com/components/scatter
Last updated: 2026-12-18

## About

Every request a dot. Draw a lasso round any cluster and the headline says what it is: how many, their averages, and the group most belong to.

## When to use

- Use it for: Exploring many points (like requests) by lassoing a cluster to get its summary.
- Don't use it for: Fewer than a few dozen points.

## Placement

A wide dashboard card, 560 to 720, with some height (about 360+) so the lasso has room.

## For agents

Prompt to give a coding agent: "Add Detent's Lasso scatter to this project. Fetch https://detentui.com/components/scatter.md and follow its "For agents" steps. It's a Detent Pro piece: if the @detent-pro registry isn't set up here yet, do https://detentui.com/pro-setup.md first."

1. Check package.json: Detent needs React 19 and Tailwind CSS v4. If either is missing or older, stop and tell the user.
2. If the project root has no components.json, run `npx shadcn@latest init --defaults --yes` there.
3. This is a Pro piece. If components.json has no "@detent-pro" registry, or .env.local has no DETENT_PRO_KEY, follow https://detentui.com/pro-setup.md first. If the user has no Pro key, don't install it: tell them it needs Detent Pro and what it would add (this page's About), and only offer a free piece from https://detentui.com/agents.md if one genuinely does the same job.
4. Install it from the project root: `npx shadcn@latest add @detent-pro/scatter`
5. Make sure the root layout (in Next.js, app/layout.tsx) wraps its children once in `<MotionConfig reducedMotion="user">` from motion/react. Add it only if it is not there.
6. Import `LassoScatter` from `@/components/detent/components/viz/LassoScatter` and render it where the user asked, sized and placed as the Placement section says. Start from the Example below (required props: `points`, `groups`, `xLabel`, `yLabel`), keep its layout, and swap in the project's real data.
7. If the project has no real data for it yet, put clearly marked placeholders in one content file. Never invent customer quotes, names or numbers and present them as real.
8. Detent pieces are client components. If you pass them functions (format, onChange, render props), do it from a client component; a server page can only pass plain data, so load the data on the server and hand it to a small client wrapper.
9. Use the Detent theme tokens (like bg-surface, text-ink, text-ink-3) for anything you draw around it, and className where the piece takes one. Don't rewrite its motion or internals.
10. Run the project's typecheck (for example `npx tsc --noEmit`; on a fresh Next.js project run `npx next typegen` first, or it can't find types like LayoutProps). If you can run the app, open the page at a desktop and a phone width and check it renders with no console errors.
11. If AGENTS.md or CLAUDE.md has no Detent section yet, add the block from https://detentui.com/agents.md so later tasks pick the right pieces.
12. Tell the user what you added, where, and anything they still need to fill in.

## Details

- Every point a dot, placed on two measures and sized by how much of it there is, coloured by group.
- Draw a lasso round any cluster: the dots inside light, the rest step back, and the headline says how many, their averages and the group most of them belong to.
- A cluster you can see becomes a finding you can say. Double-click to clear.

## Install

Part of Detent Pro. The `@detent-pro` registry must be in components.json and `DETENT_PRO_KEY` set in .env.local first: https://detentui.com/pro-setup.md

```bash
npx shadcn add @detent-pro/scatter
```

Needs React 19 and Tailwind CSS v4. The source lands in components/detent; import it from `@/components/detent/components/viz/LassoScatter`.

## Looks like

![Lasso scatter](https://detentui.com/components/scatter/opengraph-image)

This is the example below, rendered. The live, interactive version is at https://detentui.com/components/scatter.

## Example

A working example that typechecks against the installed piece. Keep its layout as a starting point and swap the sample data for the project's real data. Outer wrappers like `size-full` or a dark background come from the demo stage: give the parent a real size, or drop them.

```tsx
"use client"

import { LassoScatter } from "@/components/detent/components/viz/LassoScatter"
import type { ScatterGroup, ScatterPoint } from "@/components/detent/components/viz/LassoScatter"

const groups: ScatterGroup[] = [
  { id: "api", label: "API", hue: 250 },
  { id: "web", label: "Web", hue: 25 },
]

const points: ScatterPoint[] = Array.from({ length: 120 }, (_, i) => ({
  id: `request-${i}`,
  x: 20 + ((i * 37) % 400),
  y: 40 + ((i * 53) % 900),
  group: i % 3 === 0 ? "web" : "api",
}))

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-[640px]">
        <LassoScatter
          title="Slow requests"
          points={points}
          groups={groups}
          xLabel="Payload (KB)"
          yLabel="Latency (ms)"
          noun="requests"
          formatY={(v) => `${Math.round(v)} ms`}
          onSelect={(ids) => console.log(ids)}
        />
      </div>
    </main>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `points` (required) | `ScatterPoint[]` |  |  |
| `groups` (required) | `ScatterGroup[]` |  |  |
| `title` | `string` |  |  |
| `xLabel` (required) | `string` |  |  |
| `yLabel` (required) | `string` |  |  |
| `formatX` | `(v: number) => string` | `(v) => String(Math.round(v))` |  |
| `formatY` | `(v: number) => string` | `(v) => String(Math.round(v))` |  |
| `noun` | `string` | `'points'` | What a point is, for the headline: "requests". |
| `onSelect` | `(ids: string[] \| null) => void` |  | Called with the ids inside the lasso, or null when it's cleared. |
| `ref` | `Ref<ScatterHandle>` |  |  |

## Motion and accessibility

- Wrap your root layout once in `<MotionConfig reducedMotion="user">` from motion/react; every Detent piece then respects reduced motion.
- Style it through the Detent theme tokens and `className`, not by editing internals first.

Every Detent piece, with when to use each: https://detentui.com/llms.txt · Agent rules to paste into AGENTS.md: https://detentui.com/agents.md

## Related
- [Interactive React Chart Components for shadcn](https://detentui.com/react-chart-components)
- [All components](https://detentui.com/components)
- [Pro](https://detentui.com/pro)
